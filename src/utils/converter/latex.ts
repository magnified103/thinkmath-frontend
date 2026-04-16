import { getLatexRulesByType } from '@/actions/server/latex';

type LatexConfig = {
  environmentsToRemove: string[];
  commandsToRemove: string[];
  mathCommands: string[];
  commandReplacements: Record<string, string>;
};

// Shared cache for all instances
type ConfigCache = {
  ENVIRONMENTS_TO_REMOVE: Set<string>;
  COMMANDS_TO_REMOVE: Set<string>;
  MATH_COMMANDS: Set<string>;
  COMMAND_REPLACEMENTS: Map<string, string>;
};

let globalConfigCache: ConfigCache | null = null;

let configLoadPromise: Promise<void> | null = null;

export class LatexConverter {
  private ENVIRONMENTS_TO_REMOVE: Set<string> = new Set();
  private COMMANDS_TO_REMOVE: Set<string> = new Set();
  private MATH_COMMANDS: Set<string> = new Set();
  private COMMAND_REPLACEMENTS: Map<string, string> = new Map();

  /**
   * Load latex rules from API and format data structure
   * Uses shared cache to avoid multiple API calls
   */
  private async loadConfig(): Promise<void> {
    // Use cached config if available
    if (globalConfigCache) {
      this.ENVIRONMENTS_TO_REMOVE = globalConfigCache.ENVIRONMENTS_TO_REMOVE;
      this.COMMANDS_TO_REMOVE = globalConfigCache.COMMANDS_TO_REMOVE;
      this.MATH_COMMANDS = globalConfigCache.MATH_COMMANDS;
      this.COMMAND_REPLACEMENTS = globalConfigCache.COMMAND_REPLACEMENTS;
      return;
    }

    // If already loading, wait for that promise
    if (configLoadPromise) {
      await configLoadPromise;
      // After awaiting, check cache again
      const cache: ConfigCache | null = globalConfigCache;
      if (cache) {
        this.ENVIRONMENTS_TO_REMOVE = (cache as any).ENVIRONMENTS_TO_REMOVE;
        this.COMMANDS_TO_REMOVE = (cache as any).COMMANDS_TO_REMOVE;
        this.MATH_COMMANDS = (cache as any).MATH_COMMANDS;
        this.COMMAND_REPLACEMENTS = (cache as any).COMMAND_REPLACEMENTS;
      }
      return;
    }

    // Start loading config
    configLoadPromise = (async () => {
      try {
        // Fetch all rule types in parallel
        const [envRemove, cmdRemove, mathCmd, cmdReplace] = await Promise.all([
          getLatexRulesByType('ENVIRONMENT_REMOVE'),
          getLatexRulesByType('COMMAND_REMOVE'),
          getLatexRulesByType('MATH_COMMAND'),
          getLatexRulesByType('COMMAND_REPLACEMENT'),
        ]);

        // Format ENVIRONMENTS_TO_REMOVE: push patterns into array
        const environmentsToRemove = new Set<string>();
        if (envRemove.data && Array.isArray(envRemove.data)) {
          envRemove.data.forEach((item: any) => {
            environmentsToRemove.add(item.pattern || item.value || item);
          });
        }

        // Format COMMANDS_TO_REMOVE: push patterns into array
        const commandsToRemove = new Set<string>();
        if (cmdRemove.data && Array.isArray(cmdRemove.data)) {
          cmdRemove.data.forEach((item: any) => {
            commandsToRemove.add(item.pattern || item.value || item);
          });
        }

        // Format MATH_COMMANDS: push patterns into array
        const mathCommands = new Set<string>();
        if (mathCmd.data && Array.isArray(mathCmd.data)) {
          mathCmd.data.forEach((item: any) => {
            mathCommands.add(item.pattern || item.value || item);
          });
        }

        // Format COMMAND_REPLACEMENTS: object array with key=pattern, value=replacement
        const commandReplacements = new Map<string, string>();
        if (cmdReplace.data && Array.isArray(cmdReplace.data)) {
          cmdReplace.data.forEach((item: any) => {
            commandReplacements.set(
              item.pattern || item.key,
              item.replacement || item.value
            );
          });
        }

        // Store in global cache
        globalConfigCache = {
          ENVIRONMENTS_TO_REMOVE: environmentsToRemove,
          COMMANDS_TO_REMOVE: commandsToRemove,
          MATH_COMMANDS: mathCommands,
          COMMAND_REPLACEMENTS: commandReplacements,
        };

        // Copy to instance
        this.ENVIRONMENTS_TO_REMOVE = environmentsToRemove;
        this.COMMANDS_TO_REMOVE = commandsToRemove;
        this.MATH_COMMANDS = mathCommands;
        this.COMMAND_REPLACEMENTS = commandReplacements;
      } catch (error) {
        console.error('Failed to load latex config from API:', error);
        configLoadPromise = null; // Reset to allow retry
        throw new Error('Failed to load latex configuration');
      }
    })();

    await configLoadPromise;
  }

  private autoBalanceBraces(latex: string): string {
    let result = latex;

    // Find the last line by traversing from the end until we hit a line break
    let lastLineStart = result.length;
    for (let i = result.length - 1; i >= 0; i--) {
      if (result[i] === '\n') {
        lastLineStart = i + 1;
        break;
      }
      if (i === 0) {
        lastLineStart = 0;
      }
    }

    const lastLine = result.substring(lastLineStart);

    // Count unmatched opening braces in the last line
    let braceCount = 0;
    let inEscape = false;

    for (let i = 0; i < lastLine.length; i++) {
      const char = lastLine[i];

      if (inEscape) {
        inEscape = false;
        continue;
      }

      if (char === '\\') {
        inEscape = true;
        continue;
      }

      if (char === '{') {
        braceCount++;
      } else if (char === '}') {
        braceCount--;
      }
    }

    // Add missing closing braces if we found unmatched opening braces
    if (braceCount > 0) {
      const closingBraces = '}'.repeat(braceCount);
      result += closingBraces;
    }

    return result;
  }

  public async convert(fullLatexString: string): Promise<string> {
    // Load config from API first
    await this.loadConfig();
    let processedText = this.autoBalanceBraces(fullLatexString);

    if (processedText.trim().startsWith('\\documentclass')) {
      processedText = this.removePreambleAndDocumentTags(processedText);
    }

    processedText = this.replaceCommands(processedText);
    processedText = this.handleUnsupportedEnvironments(processedText);
    processedText = this.transformItemize(processedText);
    processedText = this.handleUnsupportedCommands(processedText);
    processedText = this.removePtMeasurements(processedText);
    processedText = this.removeOuterBracesFromCommands(processedText);
    processedText = this.convertTabularToArray(processedText);

    // Handle \circled -> \textcircled replacement
    processedText = processedText.replace(/\\circled\{/g, '\\textcircled{');

    // FIXED: Process in correct order - removed wrapMathSequences from here
    // 1. Mark escaped dollar signs for later restoration
    processedText = this.handleEscapedDollarSigns(processedText);
    // 2. Handle special case: \text{\(...\)} patterns
    processedText = this.handleTextWithInlineMath(processedText);
    // 3. Wrap *only* math LaTeX commands in math mode (but don't restore \$ yet)
    processedText = this.wrapLatexCommandsWithInlineMathPreservation(processedText);
    // 4. Process math sequences AFTER math commands are wrapped
    processedText = this.wrapMathSequences(processedText);
    // 5. Restore escaped dollar signs as $\$$ AFTER math wrapping
    processedText = processedText.replace(/___ESCAPED_DOLLAR___/g, '$\\$$$');
    console.log('processed text', processedText);
    // 6. Wrap standalone \\ in math mode
    processedText = this.wrapStandaloneDoubleBackslash(processedText);

    // Restore itemize linebreaks after all other processing
    processedText = processedText.replace(/___ITEMIZE_LINEBREAK___/g, '$\\\\$');
    processedText = this.cleanup(processedText);

    return processedText;
  }

  private removePreambleAndDocumentTags(latex: string): string {
    const preamblePattern = /\\documentclass[\s\S]*?\\begin\{document\}/;
    const noPreamble = latex.replace(preamblePattern, '');
    return noPreamble.replace(/\\end\{document\}/g, '');
  }

  /**
   * Replaces LaTeX commands based on the commandReplacements map from config.
   * For example: \emph{text} becomes \textit{text}
   */
  private replaceCommands(latex: string): string {
    let currentLatex = latex;

    for (const [oldCommand, newCommand] of this.COMMAND_REPLACEMENTS) {
      const cmdPattern = new RegExp(
        `\\\\${this.escapeRegex(oldCommand)}(?=\\s|\\{|\\[|$)`,
        'g'
      );
      currentLatex = currentLatex.replace(cmdPattern, `\\${newCommand}`);
    }

    return currentLatex;
  }

  private handleUnsupportedEnvironments(latex: string): string {
    let currentLatex = latex;
    for (const env of this.ENVIRONMENTS_TO_REMOVE) {
      const envPattern = new RegExp(
        `\\\\begin\\{${this.escapeRegex(env)}\\}[\\s\\S]*?\\\\end\\{${this.escapeRegex(env)}\\}`,
        'g'
      );
      currentLatex = currentLatex.replace(envPattern, '');
    }
    return currentLatex;
  }

  private transformItemize(latex: string): string {
    const itemizePattern = /\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/g;

    return latex.replace(itemizePattern, (match, itemizeContent) => {
      // eslint-disable-next-line regexp/no-super-linear-backtracking
      const itemPattern = /\\item\s*([\s\S]*?)(?=\\item|$)/g;
      let itemizeReplacement = '';
      let itemMatch = itemPattern.exec(itemizeContent);

      while (itemMatch !== null) {
        let itemText = itemMatch[1].trim();
        itemText = itemText.replace(/\s+$/, '');
        if (itemText) {
          itemizeReplacement += `$\\bullet$ ${itemText} ___ITEMIZE_LINEBREAK___\n`;
        }
        itemMatch = itemPattern.exec(itemizeContent);
      }

      return itemizeReplacement;
    });
  }

  /**
   * Removes [number pt] patterns that are incompatible with KaTeX/MathJax
   */
  private removePtMeasurements(latex: string): string {
    const ptPattern = /\[\s*\d+(?:\.\d+)?\s*pt\s*\]/g;
    return latex.replace(ptPattern, '');
  }

  /**
   * Remove outer braces from lines that start with LaTeX commands and have no math content
   */
  private removeOuterBracesFromCommands(latex: string): string {
    const lines = latex.split('\n');
    const processedLines = lines.map((line) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('{') && trimmedLine.endsWith('}') && trimmedLine.length > 2) {
        const innerContent = trimmedLine.slice(1, -1);
        if (innerContent.match(/^\s*\\[a-z]+/i) && !this.containsMathContent(innerContent)) {
          return line.replace(trimmedLine, innerContent);
        }
      }
      return line;
    });
    return processedLines.join('\n');
  }

  /**
   * UPDATED: Check if content is already wrapped in math delimiters
   */
  private isAlreadyWrappedInMath(content: string): boolean {
    const trimmedContent = content.trim();

    // Check for \( ... \) wrapping
    if (trimmedContent.startsWith('\\(') && trimmedContent.endsWith('\\)')) {
      return true;
    }

    // Check for $ ... $ wrapping
    if (trimmedContent.startsWith('$') && trimmedContent.endsWith('$') && trimmedContent.length > 2) {
      return true;
    }

    // Check for \[ ... \] wrapping
    if (trimmedContent.startsWith('\\[') && trimmedContent.endsWith('\\]')) {
      return true;
    }

    return false;
  }

  /**
   * Wraps sequences of numbers with \, spacing in math mode - but only if not already in math
   * UPDATED: Now checks if content is already wrapped to prevent double-wrapping
   */
  private wrapMathSequences(latex: string): string {
    // Only wrap sequences that clearly indicate math patterns (with \, spacing)
    // This pattern specifically looks for number sequences with \, which are clearly mathematical
    const mathSequencePattern = /(\d+(?:,\s*\\,\s*\d+)+(?:,\s*\\,\s*\\textcircled\{\\textbf\{\d+\}\})?)/g;

    return latex.replace(mathSequencePattern, (match, sequence, offset) => {
      // Don't wrap if already inside math mode
      if (this.isInsideExistingMath(latex, offset)) {
        return match;
      }

      // UPDATED: Don't wrap if the sequence is already wrapped in math delimiters
      if (this.isAlreadyWrappedInMath(match)) {
        return match;
      }

      return `$${sequence}$`;
    });
  }

  private containsMathContent(line: string): boolean {
    const mathPatterns = [
      /\d+,\s*\\,/, // Matches "9,\," pattern (numbers followed by comma and \,)
      /\\,/,
      /\\;/,
      /\\!/,
      /\\quad/,
      /\\qquad/,
      /\\textcircled/,
      /\\boxed/,
      /\\frac/,
      /\\sqrt/,
      /\\sum/,
      /\\int/,
      /\\prod/,
      /\\lim/,
      /\\sin/,
      /\\cos/,
      /\\tan/,
      /\\log/,
      /\\ln/,
      /\^/,
      /_/,
      /\\alpha/,
      /\\beta/,
      /\\gamma/,
      /\\delta/,
      /\\epsilon/,
      /\\theta/,
      /\\lambda/,
      /\\mu/,
      /\\pi/,
      /\\sigma/,
      /\\phi/,
      /\\omega/,
      /\\infty/,
      /\\cdot/,
      /\\times/,
      /\\div/,
      /\\pm/,
      /\\mp/,
      /\\leq/,
      /\\geq/,
      /\\neq/,
      /\\approx/,
      /\\equiv/,
    ];

    return mathPatterns.some(pattern => pattern.test(line));
  }

  /**
   * Convert LaTeX tabular environments to KaTeX-compatible array environments
   * - Changes \begin{tabular} to \begin{array}
   * - Expands column specifications like c*{10} to repeated columns
   * - Wraps the entire table in \[ ... \] for math mode
   */
  private convertTabularToArray(latex: string): string {
    return latex.replace(
      /\\begin\{tabular\}(\{(?:[^{}]|\{[^}]*\})*\})([\s\S]*?)\\end\{tabular\}/g,
      (match, columnSpec, content) => {
        // Extract the column specification (remove outer braces)
        const spec = columnSpec.slice(1, -1);

        // Expand patterns like c*{10} or *{10}{c}
        const expandedSpec = this.expandColumnSpecification(spec);

        // Return the converted array wrapped in math mode
        return `\\[\\begin{array}{${expandedSpec}}${content}\\end{array}\\]`;
      }
    );
  }

  /**
   * Expand column specifications like c*{10} to cccccccccc
   */
  private expandColumnSpecification(spec: string): string {
    // Handle patterns like *{10}{c|} first (with pipe after column)
    let result = spec.replace(/\*\{(\d+)\}\{([|lrc]+)\}/g, (match, count, column) => {
      const num = Number.parseInt(count, 10);
      // Pattern: *{10}{c|} or *{10}{|c|}
      return column.repeat(num);
    });

    // Then handle patterns like c*{10} or |c|*{10}
    result = result.replace(/([|lrc]+)\*\{(\d+)\}/g, (match, prefix, count) => {
      const num = Number.parseInt(count, 10);
      // Pattern: c*{10} or |c|*{10}
      return prefix.repeat(num);
    });

    return result;
  }

  private handleEscapedDollarSigns(latex: string): string {
    let result = '';
    let pos = 0;

    while (pos < latex.length) {
      const dollarPos = latex.indexOf('\\$', pos);

      if (dollarPos === -1) {
        result += latex.substring(pos);
        break;
      }

      result += latex.substring(pos, dollarPos);

      if (this.isInsideExistingMath(latex, dollarPos)) {
        result += '\\$';
      } else {
        result += '___ESCAPED_DOLLAR___';
      }

      pos = dollarPos + 2;
    }

    return result;
  }

  /**
   * Handle special case: \text{\(...\)} should be wrapped as $\text{\(...\)}$
   * UPDATED: Added check to prevent double-wrapping
   */
  private handleTextWithInlineMath(latex: string): string {
    // Pattern to match \text{...} where the content contains \(...\)
    const textInlineMathPattern = /\\text\{([^{}]*\\\([^)]*\\\)[^{}]*)\}/g;

    return latex.replace(textInlineMathPattern, (match, content, offset) => {
      // Don't wrap if already inside math mode
      if (this.isInsideExistingMath(latex, offset)) {
        return match;
      }

      // UPDATED: Don't wrap if already wrapped in math delimiters
      if (this.isAlreadyWrappedInMath(match)) {
        return match;
      }

      return `$${match}$`;
    });
  }

  private handleUnsupportedCommands(latex: string): string {
    let currentLatex = latex;
    for (const cmd of this.COMMANDS_TO_REMOVE) {
      const cmdPattern = new RegExp(
        `\\\\${this.escapeRegex(cmd)}\\*?(?:\\s*(?:\\[.*?\\]|\\{.*?\\}))*\\s*`,
        'gs'
      );
      currentLatex = currentLatex.replace(cmdPattern, '');
    }
    return currentLatex;
  }

  /**
   * UPDATED: Process LaTeX commands while preserving inline math blocks and preventing double-wrapping
   * Now creates complete math expressions rather than wrapping individual components
   */
  private wrapLatexCommandsWithInlineMathPreservation(latex: string): string {
    let result = '';
    let pos = 0;

    while (pos < latex.length) {
      const backslashPos = latex.indexOf('\\', pos);
      if (backslashPos === -1) {
        result += latex.substring(pos);
        break;
      }

      result += latex.substring(pos, backslashPos);

      if (this.isInsideExistingMath(latex, backslashPos)) {
        result += '\\';
        pos = backslashPos + 1;
        continue;
      }

      // Handle \[ ... \] blocks - keep them exactly as-is (can span multiple rows)
      // and remove any \( and \) inside the block
      if (backslashPos < latex.length - 1 && latex.charAt(backslashPos + 1) === '[') {
        const displayMathEnd = latex.indexOf('\\]', backslashPos + 2);
        if (displayMathEnd === -1) {
          result += '\\';
          pos = backslashPos + 1;
          continue;
        }
        // Extract the content inside \[ ... \]
        const openDelim = '\\[';
        const closeDelim = '\\]';
        const innerContent = latex.substring(backslashPos + 2, displayMathEnd);

        // Remove all \( and \) from the inner content
        const cleanedContent = innerContent.replace(/\\\(/g, '').replace(/\\\)/g, '');

        // Reconstruct the block with cleaned content
        const displayMathBlock = openDelim + cleanedContent + closeDelim;
        result += displayMathBlock;
        pos = displayMathEnd + 2;
        continue;
      }

      // Handle \( ... \) blocks - keep them exactly as-is
      if (backslashPos < latex.length - 1 && latex.charAt(backslashPos + 1) === '(') {
        const inlineMathEnd = latex.indexOf('\\)', backslashPos + 2);
        if (inlineMathEnd === -1) {
          result += '\\';
          pos = backslashPos + 1;
          continue;
        }
        // Keep the entire \( ... \) block exactly as-is
        const inlineMathBlock = latex.substring(backslashPos, inlineMathEnd + 2);
        result += inlineMathBlock;
        pos = inlineMathEnd + 2;
        continue;
      }

      // Parse the current command first
      const cmdResult = this.parseCommandWithInlineMathHandling(latex, backslashPos);

      if (cmdResult && this.MATH_COMMANDS.has(cmdResult.commandName)) {
        // Check if there's an existing \( that would interrupt this command
        const nextOpenParen = latex.indexOf('\\(', backslashPos + 1);
        const commandEnd = cmdResult.endPos;

        // If there's a \( before the command ends, check if it's OUTSIDE the command structure
        if (nextOpenParen !== -1 && nextOpenParen < commandEnd) {
          // Check if the \( is within the command's arguments (inside braces)
          const isInsideCommandArgs = this.isPositionInsideCommandArgs(latex, backslashPos, nextOpenParen);

          if (isInsideCommandArgs) {
            // The \( is inside the command arguments, so wrap the entire command
            if (this.isAlreadyWrappedInMath(cmdResult.fullCommand)) {
              result += cmdResult.fullCommand;
            } else {
              result += `\\(${cmdResult.fullCommand}\\)`;
            }
            pos = cmdResult.endPos;
          } else {
            // The \( is outside the command, so stop before it
            const beforeOpenParen = this.findCommandEndBefore(latex, backslashPos, nextOpenParen);
            if (beforeOpenParen > backslashPos) {
              const partialCommand = latex.substring(backslashPos, beforeOpenParen);
              if (this.isAlreadyWrappedInMath(partialCommand)) {
                result += partialCommand;
              } else {
                result += `\\(${partialCommand}\\)`;
              }
              pos = beforeOpenParen;
            } else {
              result += '\\';
              pos = backslashPos + 1;
            }
          }
        } else {
          // No interrupting \(, wrap the complete command
          if (this.isAlreadyWrappedInMath(cmdResult.fullCommand)) {
            result += cmdResult.fullCommand;
          } else {
            result += `\\(${cmdResult.fullCommand}\\)`;
          }
          pos = cmdResult.endPos;
        }
      } else if (cmdResult) {
        result += cmdResult.fullCommand;
        pos = cmdResult.endPos;
      } else {
        result += '\\';
        pos = backslashPos + 1;
      }
    }

    return result;
  }

  // Helper method to check if a position is inside command arguments (within braces)
  private isPositionInsideCommandArgs(latex: string, commandStart: number, checkPos: number): boolean {
    let pos = commandStart;

    // Skip the backslash
    if (latex[pos] === '\\') {
      pos++;
    }

    // Skip the command name
    while (pos < latex.length && /[a-z]/i.test(latex[pos])) {
      pos++;
    }

    // Check if the position is within any argument braces
    while (pos < checkPos && pos < latex.length) {
      const char = latex[pos];

      if (char === '{') {
        // Find the matching closing brace
        let braceCount = 1;
        pos++;
        const argStart = pos;

        while (pos < latex.length && braceCount > 0) {
          if (latex[pos] === '{') {
            braceCount++;
          } else if (latex[pos] === '}') {
            braceCount--;
          }

          // If our check position is within this argument
          if (pos === checkPos && braceCount > 0) {
            return true;
          }

          pos++;
        }

        // If checkPos is within the argument we just parsed
        if (checkPos >= argStart && checkPos < pos && braceCount === 0) {
          return true;
        }
      } else if (char === '[') {
        // Optional argument - find the matching closing bracket
        let bracketCount = 1;
        pos++;
        const optArgStart = pos;

        while (pos < latex.length && bracketCount > 0) {
          if (latex[pos] === '[') {
            bracketCount++;
          } else if (latex[pos] === ']') {
            bracketCount--;
          }

          // If our check position is within this optional argument
          if (pos === checkPos && bracketCount > 0) {
            return true;
          }

          pos++;
        }

        // If checkPos is within the optional argument we just parsed
        if (checkPos >= optArgStart && checkPos < pos && bracketCount === 0) {
          return true;
        }
      } else if (/\s/.test(char)) {
        // Whitespace - move to next character
        pos++;
      } else {
        // Other characters - we're likely past the arguments
        break;
      }
    }

    return false;
  }

  // Helper method to find where a command ends before an interrupting position
  private findCommandEndBefore(latex: string, commandStart: number, interruptPos: number): number {
    // Parse the command to understand its structure
    let pos = commandStart;

    // Skip the backslash
    if (latex[pos] === '\\') {
      pos++;
    }

    // Skip the command name
    while (pos < latex.length && /[a-z]/i.test(latex[pos])) {
      pos++;
    }

    // Handle arguments - we need to complete all arguments before stopping
    while (pos < interruptPos && pos < latex.length) {
      const char = latex[pos];

      if (char === '{') {
        // Find the matching closing brace
        let braceCount = 1;
        pos++;
        while (pos < interruptPos && pos < latex.length && braceCount > 0) {
          if (latex[pos] === '{') {
            braceCount++;
          } else if (latex[pos] === '}') {
            braceCount--;
          }
          pos++;
        }
        // If we completed all braces, this is a good stopping point
        if (braceCount === 0) {
          return pos;
        }
        // If braces weren't completed before interrupt, stop before the interrupt
        return interruptPos;
      } else if (char === '[') {
        // Optional argument - find the matching closing bracket
        let bracketCount = 1;
        pos++;
        while (pos < interruptPos && pos < latex.length && bracketCount > 0) {
          if (latex[pos] === '[') {
            bracketCount++;
          } else if (latex[pos] === ']') {
            bracketCount--;
          }
          pos++;
        }
        // Continue to look for more arguments after optional ones
        if (bracketCount === 0) {
          continue;
        }
        return interruptPos;
      } else if (/\s/.test(char)) {
        // Whitespace - command might be complete
        return pos;
      } else {
        // Other characters - command might be complete
        return pos;
      }
    }

    return pos;
  }

  /**
   * UPDATED: Extract complete math expressions that should be wrapped together
   * This identifies mathematical expressions that should be kept as single math blocks
   */
  private extractMathExpression(text: string, startPos: number): { expression: string; endPos: number } | null {
    if (startPos >= text.length || text.charAt(startPos) !== '\\') {
      return null;
    }

    // Look for patterns like \dfrac{1}{3}=\dfrac{1\times 2}{3\times 2}=\dfrac{2}{6}
    let pos = startPos;
    let expression = '';
    let foundMathCommand = false;

    while (pos < text.length) {
      const char = text.charAt(pos);

      // Stop at certain delimiters that indicate end of math expression
      if (char === '\n' || char === '$' || (char === '\\' && pos > startPos && this.isNewMathCommand(text, pos))) {
        // Check if we have spacing commands like \hspace that should be separate
        if (char === '\\' && text.substring(pos).match(/^\\hspace/)) {
          break;
        }
        if (char === '\n' || char === '$') {
          break;
        }
      }

      // Parse LaTeX commands
      if (char === '\\') {
        const cmdResult = this.parseCommandWithInlineMathHandling(text, pos);
        if (cmdResult) {
          if (this.MATH_COMMANDS.has(cmdResult.commandName)) {
            foundMathCommand = true;
          }
          expression += cmdResult.fullCommand;
          pos = cmdResult.endPos;
        } else {
          expression += char;
          pos++;
        }
      } else if (char === '=' && foundMathCommand) {
        // Continue if we find equals sign after math command
        expression += char;
        pos++;
      } else if (char.match(/[\d\s{}()]/)) {
        // Include numbers, spaces, braces, parentheses
        expression += char;
        pos++;
      } else {
        // Stop at other characters
        break;
      }
    }

    // Only return if we found at least one math command and have a substantial expression
    if (foundMathCommand && expression.length > 0) {
      return { expression, endPos: pos };
    }

    return null;
  }

  /**
   * Check if the position starts a new math command that should be treated separately
   */
  private isNewMathCommand(text: string, pos: number): boolean {
    const spacingCommands = ['\\hspace', '\\vspace', '\\quad', '\\qquad'];
    for (const cmd of spacingCommands) {
      if (text.substring(pos).startsWith(cmd)) {
        return true;
      }
    }
    return false;
  }

  private parseCommandWithInlineMathHandling(text: string, startPos: number): CommandResult | null {
    if (startPos >= text.length || text.charAt(startPos) !== '\\') {
      return null;
    }

    let pos = startPos + 1;

    let cmdName = '';
    while (pos < text.length && /[a-z]/i.test(text.charAt(pos))) {
      cmdName += text.charAt(pos);
      pos++;
    }

    if (cmdName.length === 0) {
      return null;
    }

    if (pos < text.length && text.charAt(pos) === '*') {
      pos++;
    }

    while (pos < text.length) {
      const c = text.charAt(pos);
      if (c === '{') {
        let braceCount = 1;
        pos++;
        while (pos < text.length && braceCount > 0) {
          const bc = text.charAt(pos);
          if (bc === '{') {
            braceCount++;
          } else if (bc === '}') {
            braceCount--;
          } else if (bc === '\\' && pos < text.length - 1) {
            // Skip escaped characters
            pos++;
          }
          pos++;
        }
        if (braceCount > 0) {
          return null;
        }
      } else if (c === '[') {
        pos++;
        while (pos < text.length && text.charAt(pos) !== ']') {
          if (text.charAt(pos) === '\\' && pos < text.length - 1) {
            // Skip escaped characters
            pos++;
          }
          pos++;
        }
        if (pos < text.length) {
          pos++;
        } else {
          return null;
        }
      } else {
        break;
      }
    }

    return new CommandResult(cmdName, text.substring(startPos, pos), pos);
  }

  private isInsideExistingMath(text: string, pos: number): boolean {
    let dollarCount = 0;
    for (let i = 0; i < pos; i++) {
      if (text.charAt(i) === '$' && (i === 0 || text.charAt(i - 1) !== '\\')) {
        dollarCount++;
      }
    }

    if (dollarCount % 2 === 1) {
      return true;
    }

    const before = text.substring(0, pos);
    const openParen = this.countOccurrences(before, '\\(');
    const closeParen = this.countOccurrences(before, '\\)');
    if (openParen > closeParen) {
      return true;
    }

    const openBracket = this.countOccurrences(before, '\\[');
    const closeBracket = this.countOccurrences(before, '\\]');
    if (openBracket > closeBracket) {
      return true;
    }

    return false;
  }

  private countOccurrences(text: string, substring: string): number {
    let count = 0;
    let pos = 0;
    pos = text.indexOf(substring, pos);
    while (pos !== -1) {
      count++;
      pos += substring.length;
      pos = text.indexOf(substring, pos);
    }
    return count;
  }

  /**
   * Wraps standalone \\ that come after text or math blocks
   */
  private wrapStandaloneDoubleBackslash(latex: string): string {
    let result = '';
    let pos = 0;

    while (pos < latex.length) {
      if (pos < latex.length - 1 && latex.charAt(pos) === '\\' && latex.charAt(pos + 1) === '\\') {
        if (this.isInsideExistingMath(latex, pos)) {
          // Already inside math, don't wrap
          result += '\\\\';
        } else {
          // Wrap standalone \\
          result += '$\\\\$';
        }
        pos += 2;
      } else {
        result += latex.charAt(pos);
        pos++;
      }
    }

    return result;
  }

  private cleanup(latex: string): string {
    const cleaned = latex.replace(/\n{3,}/g, '\n\n');
    return cleaned.trim();
  }

  private escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

class CommandResult {
  constructor(
    public readonly commandName: string,
    public readonly fullCommand: string,
    public readonly endPos: number
  ) { }
}
