import { getLatexRulesByType } from './index';

export type LatexReplacement = {
  id: string;
  pattern: string;
  replacement: string;
};

export type LatexConfigFormatted = {
  ENVIRONMENTS_TO_REMOVE: Set<LatexReplacement>;
  COMMANDS_TO_REMOVE: Set<LatexReplacement>;
  MATH_COMMANDS: Set<LatexReplacement>;
  COMMAND_REPLACEMENTS: Set<LatexReplacement>;
};

export async function getLatexConfigFormatted(): Promise<LatexConfigFormatted> {
  // Fetch all rule types in parallel
  const [envRemove, cmdRemove, mathCmd, cmdReplace] = await Promise.all([
    getLatexRulesByType('ENVIRONMENT_REMOVE'),
    getLatexRulesByType('COMMAND_REMOVE'),
    getLatexRulesByType('MATH_COMMAND'),
    getLatexRulesByType('COMMAND_REPLACEMENT'),
  ]);

  // Format ENVIRONMENTS_TO_REMOVE
  const environmentsToRemove = new Set<LatexReplacement>();
  if (envRemove.data && Array.isArray(envRemove.data)) {
    envRemove.data.forEach((item: any) => {
      environmentsToRemove.add({
        id: item.id,
        pattern: item.pattern || item.value || item,
        replacement: "",
      });
    });
  }

  // Format COMMANDS_TO_REMOVE
  const commandsToRemove = new Set<LatexReplacement>();
  if (cmdRemove.data && Array.isArray(cmdRemove.data)) {
    cmdRemove.data.forEach((item: any) => {
      commandsToRemove.add({
        id: item.id,
        pattern: item.pattern || item.value || item,
        replacement: "",
      });
    });
  }

  // Format MATH_COMMANDS
  const mathCommands = new Set<LatexReplacement>();
  if (mathCmd.data && Array.isArray(mathCmd.data)) {
    mathCmd.data.forEach((item: any) => {
      mathCommands.add({
        id: item.id,
        pattern: item.pattern || item.value || item,
        replacement: "",
      });
    });
  }

  // Format COMMAND_REPLACEMENTS
  const commandReplacements = new Set<LatexReplacement>();
  if (cmdReplace.data && Array.isArray(cmdReplace.data)) {
    cmdReplace.data.forEach((item: any) => {
      commandReplacements.add({
        id: item.id,
        pattern: item.pattern || item.key,
        replacement: item.replacement || item.value,
      });
    });
  }

  return {
    ENVIRONMENTS_TO_REMOVE: environmentsToRemove,
    COMMANDS_TO_REMOVE: commandsToRemove,
    MATH_COMMANDS: mathCommands,
    COMMAND_REPLACEMENTS: commandReplacements,
  };
}
