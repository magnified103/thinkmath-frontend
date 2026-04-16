import React from "react";
import { ImTexRender } from "@/components";

type HighlightedInputsProps = {
  myAnswer: string;
  rightAnswer: string;
  showKey?: boolean;
};

const HighlightedInputs = ({
  myAnswer,
  rightAnswer,
  showKey = true,
}: HighlightedInputsProps) => {
  const simpleHash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    return String(h).replace(/-/g, "n");
  };

  const makeKey = (prefix: string, part: string, idx: number) => {
    const p = typeof part === "string" ? part : String(part ?? "");
    return `${prefix}-${simpleHash(p)}-${idx}`;
  };
  const parseValue = (val: string) =>
    val.replace(/^\{\{\{/, "").replace(/\}\}\}$/, "");

  const splitString = (content: string) => {
    const result: string[] = [];
    let i = 0;

    while (i < content.length) {
      const fracMatch = content.slice(i).match(/^_FRACTION\(/);
      const sqrtMatch = content.slice(i).match(/^_SQRT\(/);
      const tripleBraceMatch = content.slice(i).match(/^\{\{\{.*?\}\}\}/);
      const newlineMatch = content.slice(i).startsWith("_NEWLINE");

      if (newlineMatch) {
        result.push("_NEWLINE");
        i += "_NEWLINE".length;
      } else if (fracMatch || sqrtMatch) {
        const prefix = fracMatch ? "_FRACTION(" : "_SQRT(";
        const start = i + prefix.length - 1;
        let depth = 1;
        let j = start + 1;

        while (j < content.length && depth > 0) {
          if (content[j] === "(") {
            depth++;
          } else if (content[j] === ")") {
            depth--;
          }
          j++;
        }

        const fullExpr = content.slice(i, j);
        result.push(fullExpr);
        i = j;
      } else if (tripleBraceMatch) {
        const match = tripleBraceMatch[0];
        result.push(match);
        i += match.length;
      } else {
        let j = i;
        while (
          j < content.length &&
          !content.startsWith("_FRACTION(", j) &&
          !content.startsWith("_SQRT(", j) &&
          !content.startsWith("{{{", j) &&
          !content.startsWith("_NEWLINE", j)
        ) {
          j++;
        }
        const text = content.slice(i, j);
        if (text.trim() !== "") {
          result.push(text);
        }
        i = j;
      }
    }

    return result;
  };

  const parseAnswerCombined = (
    content: string
  ): (
    | string
    | { value: string }
    | { fraction: [string, string] }
    | { sqrt: string }
    | { newline: true }
    )[] => {
    const result: (
      | string
      | { value: string }
      | { fraction: [string, string] }
      | { sqrt: string }
      | { newline: true }
    )[] = [];

    const parts = splitString(content);

    for (let part of parts) {
      part = part.replace(/\\\(|\\\)/g, "");
      if (part === "_NEWLINE") {
        result.push({ newline: true });
      } else if (part.startsWith("{{{") && part.endsWith("}}}")) {
        result.push({ value: part.slice(3, -3) });
      } else if (part.startsWith("_FRACTION(")) {
        const fractionRegex = /^_FRACTION\(([^;]+);(.+)\)$/;
        const match = part.match(fractionRegex);
        if (match) {
          const [_, numerator, denominator] = match;
          result.push({ fraction: [numerator, denominator] });
        } else {
          result.push(part);
        }
      } else if (part.startsWith("_SQRT(")) {
        const sqrtRegex = /^_SQRT\(([\s\S]*)\)$/;
        const match = part.match(sqrtRegex);
        if (match) {
          const [_, content] = match;
          result.push({ sqrt: content });
        } else {
          result.push(part);
        }
      } else {
        result.push(part);
      }
    }

    return result;
  };

  const flattenInputs = (
    parts: (
      | string
      | { value: string }
      | { fraction: [string, string] }
      | { sqrt: string }
      | { newline: true }
    )[]
  ) => {
    const values: string[] = [];

    const extractInputsFromString = (str: string) => {
      const matches = str.match(/\{\{\{(.*?)\}\}\}/g);
      return matches?.map(m => m.slice(3, -3)) ?? [];
    };

    for (const part of parts) {
      if (typeof part === "object" && "value" in part) {
        values.push(part.value);
      } else if (typeof part === "object" && "fraction" in part) {
        const [num, den] = part.fraction;
        values.push(...extractInputsFromString(num));
        values.push(...extractInputsFromString(den));
      } else if (typeof part === "object" && "sqrt" in part) {
        values.push(...extractInputsFromString(part.sqrt));
      }
    }

    return values;
  };

  const myParts = parseAnswerCombined(myAnswer);
  const rightParts = parseAnswerCombined(rightAnswer);
  const rightInputValues = flattenInputs(rightParts);

  let inputIndex = 0;

  function renderMixedContent(value: string): React.ReactNode[] {
    const segments = splitString(value);
    return segments.map((seg, idx) => {
      if (seg.startsWith("{{{") && seg.endsWith("}}}")) {
        const userValue = parseValue(seg);
        const correctValue = rightInputValues[inputIndex++] ?? "";
        const isCorrect = userValue === correctValue;
        const color = !showKey ? "#FFB800" : isCorrect ? "green" : "red";
        return (
          <span
            key={makeKey("seg", seg, idx)}
            className="mr-1 inline-flex shrink-0 items-center"
            style={{ verticalAlign: "baseline" }}
          >
            <input
              type="text"
              value={userValue}
              className="mx-0.5 mt-2 w-20 rounded-md px-1 py-0.5 text-center"
              readOnly
              style={{
                color,
                border: "1px solid #ccc",
                verticalAlign: "baseline",
              }}
            />
            {showKey && !isCorrect && correctValue && (
              <span
                style={{ color: "green", fontSize: "0.85em", marginLeft: 4 }}
              >
                (
                {correctValue}
                )
              </span>
            )}
          </span>
        );
      } else if (seg.startsWith("_SQRT(")) {
        const sqrtRegex = /^_SQRT\(([\s\S]*)\)$/;
        const match = seg.match(sqrtRegex);
        if (match) {
          return (
            <span key={makeKey("seg-sqrt", match[1], idx)}>
              {renderSqrt(match[1])}
            </span>
          );
        }
        return (
          <span className="inline-block" key={makeKey("seg-text", seg, idx)}>
            <ImTexRender content={seg} images={new Map()} />
          </span>
        );
      } else if (seg.startsWith("_FRACTION(")) {
        const fractionRegex = /^_FRACTION\(([^;]+);(.+)\)$/;
        const match = seg.match(fractionRegex);
        if (match) {
          const [_, numerator, denominator] = match;
          return (
            <span key={makeKey("seg-frac", seg, idx)}>
              {renderFraction(numerator, denominator)}
            </span>
          );
        }
        return (
          <span className="inline-block" key={makeKey("seg-text", seg, idx)}>
            <ImTexRender content={seg} images={new Map()} />
          </span>
        );
      } else {
        return (
          <span className="inline-block" key={makeKey("seg-text", seg, idx)}>
            <ImTexRender content={seg} images={new Map()} />
          </span>
        );
      }
    });
  }

  function renderFraction(
    numerator: string,
    denominator: string
  ): React.ReactNode {
    return (
      <span
        className="inline-flex flex-col items-center gap-0.5"
        style={{ margin: "0 4px", verticalAlign: "baseline" }}
      >
        <div className="flex items-center">{renderMixedContent(numerator)}</div>
        <hr
          style={{
            width: "100%",
            border: "1px solid black",
            margin: "2px 0",
          }}
        />
        <div className="flex items-center">
          {renderMixedContent(denominator)}
        </div>
      </span>
    );
  }

  function renderSqrt(content: string): React.ReactNode {
    return (
      <span
        className="relative mx-0.5 inline-flex"
        style={{ verticalAlign: "baseline" }}
      >
        <span className="absolute -left-1 bottom-0 h-3 w-[2px] rotate-[-25deg] bg-black"></span>
        <span className="flex items-center border-l-2 border-t-2 border-black px-1 pt-0.5">
          {renderMixedContent(content)}
        </span>
      </span>
    );
  }

  const renderContent = () => {
    const elements: React.ReactNode[][] = [[]];
    let currentLine: React.ReactNode[] = [];

    for (let index = 0; index < myParts.length; index++) {
      const part = myParts[index];

      if (typeof part === "object" && "newline" in part) {
        elements.push([]);
        currentLine = [];
        continue;
      } else if (typeof part === "string") {
        currentLine.push(
          <span
            key={makeKey("part-text", part, index)}
            className="inline-block"
          >
            <ImTexRender content={part} images={new Map()} />
          </span>
        );
      } else if ("value" in part) {
        const userValue = part.value;
        const correctValue = rightInputValues[inputIndex++] ?? "";
        const isCorrect = userValue.toLowerCase() === correctValue.toLowerCase();
        const color = !showKey ? "#FFB800" : isCorrect ? "green" : "red";
        currentLine.push(
          <span
            key={makeKey("part-value", part.value ?? "", index)}
            className="mr-1 inline-flex shrink-0 items-center"
            style={{ verticalAlign: "baseline" }}
          >
            <input
              type="text"
              value={userValue}
              readOnly
              className="mx-0.5 mt-2 w-20 rounded-md px-1 py-0.5 text-center"
              style={{
                color,
                border: "1px solid #ccc",
                verticalAlign: "baseline",
              }}
            />
            {showKey && !isCorrect && correctValue && (
              <span
                style={{ color: "green", fontSize: "0.85em", marginLeft: 4 }}
              >
                (
                {correctValue}
                )
              </span>
            )}
          </span>
        );
      } else if ("fraction" in part) {
        const [numerator, denominator] = part.fraction;
        currentLine.push(
          <span
            key={makeKey("part-frac", `${numerator}|${denominator}`, index)}
            className="inline-block"
          >
            {renderFraction(numerator, denominator)}
          </span>
        );
      } else if ("sqrt" in part) {
        currentLine.push(
          <span
            key={makeKey("part-sqrt", part.sqrt, index)}
            className="inline-block"
          >
            {renderSqrt(part.sqrt)}
          </span>
        );
      }

      elements[elements.length - 1] = currentLine;
    }

    return elements.map((line, index) => {
      const childKeys = line.map(el =>
        el && typeof el === "object" && "key" in el
          ? String((el as any).key)
          : String(index)
      );
      const lineKey = makeKey("line", childKeys.join("|"), index);
      return (
        <div
          key={lineKey}
          className="my-2 flex w-full flex-wrap items-baseline gap-2 overflow-x-auto"
        >
          {line}
        </div>
      );
    });
  };

  return <div className="flex flex-col overflow-x-auto">{renderContent()}</div>;
};

export { HighlightedInputs };
