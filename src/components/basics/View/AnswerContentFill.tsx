/* eslint-disable ts/no-use-before-define */
"use client";
import type { JSX } from "react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ImTexRender } from "../Question/ImTexRender";

type AnswerContentFillProps = {
  curValue: string;
  setValue?: (
    value: React.SetStateAction<{
      id: string;
      answer: string;
    }>
  ) => void;
};

const AnswerContentFill = ({
  curValue = "",
  setValue,
}: AnswerContentFillProps) => {
  const [outputElements, setOutputElements] = useState<React.JSX.Element[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const partsRef = useRef<string[]>([]);
  const focusIndexRef = useRef<number | null>(null);
  const inputRefsMap = useRef<Map<number, HTMLInputElement>>(new Map());

  const simpleHash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    // base36 and replace minus to keep key valid
    return String(h).replace(/-/g, "n");
  };

  const makeKey = (prefix: string, part: string, idx: number) => {
    const p = typeof part === "string" ? part : String(part ?? "");
    return `${prefix}-${simpleHash(p)}-${idx}`;
  };

  const updateString = useCallback(
    (value: string, changedIndex: number) => {
      const newValue = !value.trim() ? "?" : value.trim();
      const updatedParts = [...partsRef.current];

      if (newValue.startsWith("_FRACTION") || newValue.startsWith("_SQRT")) {
        updatedParts[changedIndex] = newValue;
      } else {
        for (let i = 0; i < updatedParts.length; i++) {
          if (
            updatedParts[i].startsWith("{{{") &&
            updatedParts[i].endsWith("}}}")
          ) {
            if (i === changedIndex) {
              updatedParts[i] = `{{{${newValue}}}}`;
              break;
            }
          }
        }
      }

      partsRef.current = updatedParts;
      const updatedString = updatedParts.join("");
      setValue?.({
        id: "",
        answer: updatedString,
      });
    },
    [setValue]
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    focusIndexRef.current = index;
    updateString(e.target.value, index);
  };

  const setInputRef = (index: number) => (el: HTMLInputElement | null) => {
    if (el) {
      inputRefsMap.current.set(index, el);
    } else {
      inputRefsMap.current.delete(index);
    }
  };

  const splitString = (content: string) => {
    const result: string[] = [];
    let i = 0;
    let iterations = 0;
    const maxIterations = Math.max(1000, content.length * 2);

    while (i < content.length) {
      iterations++;
      if (iterations > maxIterations) {
        // Safety guard to avoid infinite loops on malformed input
        setParseError(
          "Answer content has invalid format causing a parsing loop. Showing best-effort render."
        );
        // Push the remaining as plain text and break
        result.push(content.slice(i));
        break;
      }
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
      } else if (content.startsWith("{{{", i)) {
        // Malformed opening '{{{' without closing '}}}'
        setParseError(
          prev =>
            prev ??
            "Found malformed placeholder '{{{...}}}' in answer. Rendering best-effort."
        );
        // Consume the opening braces as plain text to avoid stalling
        result.push("{{{");
        i += 3;
      } else {
        // Collect regular text until next special token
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

  const parseValue = (value: string) => {
    if (value.startsWith("{{{") && value.endsWith("}}}")) {
      const extracted = value.slice(3, -3);
      return extracted === "?" ? "" : extracted;
    }
    return value;
  };

  const renderFraction = (
    expression: string,
    parentIndex: number,
    parentValue?: string
  ) => {
    const fractionRegex = /^_FRACTION\(([^;]+);(.+)\)$/;
    const match = expression.match(fractionRegex);

    if (!match) {
      return <span style={{ verticalAlign: "baseline" }}>{expression}</span>;
    }
    const [_, numerator, denominator] = match;

    const renderMixedContent = (
      value: string,
      isNumerator: boolean
    ): React.ReactNode[] => {
      const parts = splitString(value);
      return parts.map((part, idx) => {
        // remove inline LaTeX delimiters like \( and \)
        const cleanedPart =
          typeof part === "string" ? part.replace(/\\\(|\\\)/g, "") : part;

        if (part.startsWith("{{{") && part.endsWith("}}}")) {
          const val = parseValue(part);
          return (
            <span
              key={makeKey("input-wrapper", part, idx)}
              className="inline-flex shrink-0"
              style={{ verticalAlign: "baseline" }}
            >
              <input
                ref={setInputRef(parentIndex)}
                type="text"
                value={val}
                onChange={(e) => {
                  focusIndexRef.current = parentIndex;
                  const newValue = !e.target.value.trim()
                    ? "?"
                    : e.target.value.trim();
                  const newValueWrapped = `{{{${newValue}}}}`;
                  const updated = isNumerator
                    ? `_FRACTION(${value.replace(
                      part,
                      newValueWrapped
                    )};${denominator})`
                    : `_FRACTION(${numerator};${value.replace(
                      part,
                      newValueWrapped
                    )})`;

                  if (parentValue) {
                    const updatedValue = parentValue.replace(
                      /_FRACTION\([^()]*\)/,
                      updated
                    );
                    updateString(updatedValue, parentIndex);
                    return;
                  }

                  updateString(updated, parentIndex);
                }}
                className="mx-0.5 w-20 rounded-md px-1 py-0.5 text-center"
                style={{ verticalAlign: "baseline" }}
              />
            </span>
          );
        } else if (part.startsWith("_SQRT")) {
          // Render nested fraction with its own input handling
          return (
            <span key={makeKey("fraction-sqrt", part, idx)}>
              {renderSqrt(
                part,
                parentIndex,
                `_FRACTION(${numerator};${denominator})`,
                isNumerator
              )}
            </span>
          );
        } else {
          return (
            <span key={makeKey("text", part, idx)} className="inline-block">
              <ImTexRender content={cleanedPart as string} images={new Map()} />
            </span>
          );
        }
      });
    };

    return (
      <span
        className="inline-flex flex-col items-center gap-0.5"
        style={{ verticalAlign: "baseline", margin: "0 4px" }}
      >
        <div className="flex flex-wrap items-baseline">
          {renderMixedContent(numerator, true)}
        </div>
        <hr
          style={{ width: "100%", border: "1px solid black", margin: "2px 0" }}
        />
        <div className="flex flex-wrap items-baseline">
          {renderMixedContent(denominator, false)}
        </div>
      </span>
    );
  };

  const renderSqrt = (
    expression: string,
    parentIndex: number,
    parentValue?: string,
    isNumerator?: boolean
  ) => {
    const sqrtRegex = /^_SQRT\(([\s\S]*)\)$/;
    const match = expression.match(sqrtRegex);
    if (!match) {
      return <span style={{ verticalAlign: "baseline" }}>{expression}</span>;
    }

    const [_, content] = match;

    const renderSqrtContent = (value: string): React.ReactNode[] => {
      const parts = splitString(value); // Split content inside _SQRT
      return parts.map((part, idx) => {
        if (part.startsWith("{{{") && part.endsWith("}}}")) {
          const val = parseValue(part);
          return (
            <span
              key={makeKey("sqrt-input-wrapper", part, idx)}
              className="inline-flex shrink-0"
              style={{ verticalAlign: "baseline" }}
            >
              <input
                ref={setInputRef(parentIndex)}
                type="text"
                value={val}
                onChange={(e) => {
                  focusIndexRef.current = parentIndex;
                  const newValue = !e.target.value.trim()
                    ? "?"
                    : e.target.value.trim();
                  const newValueWrapped = `{{{${newValue}}}}`;
                  const updatedContent = parts
                    .map((p, i) => (i === idx ? newValueWrapped : p))
                    .join("");
                  const updated = `_SQRT(${updatedContent})`;
                  if (parentValue) {
                    const fractionRegex = /^_FRACTION\(([^;]+);(.+)\)$/;
                    const match = parentValue.match(fractionRegex);
                    if (!match) {
                      return (
                        <span style={{ verticalAlign: "baseline" }}>
                          {expression}
                        </span>
                      );
                    }
                    const [_, numerator, denominator] = match;

                    const sqrtExprRegex =
                      // eslint-disable-next-line regexp/no-super-linear-backtracking
                      /_SQRT\([^)]*\{\{\{[^}]+\}\}\}[^)]*\)/;
                    if (isNumerator) {
                      const matchInNumerator = numerator.match(sqrtExprRegex);
                      let updatedNumerator = numerator;
                      if (matchInNumerator) {
                        updatedNumerator = numerator.replace(
                          matchInNumerator[0],
                          updated
                        );
                      }
                      const newValue = `_FRACTION(${updatedNumerator};${denominator})`;
                      updateString(newValue, parentIndex);
                    } else {
                      const matchInDenominator =
                        denominator.match(sqrtExprRegex);
                      let updatedDenominator = denominator;
                      if (matchInDenominator) {
                        updatedDenominator = denominator.replace(
                          matchInDenominator[0],
                          updated
                        );
                      }
                      const newValue = `_FRACTION(${numerator};${updatedDenominator})`;
                      updateString(newValue, parentIndex);
                    }
                    return;
                  }
                  updateString(updated, parentIndex);
                }}
                className="mx-0.5 w-20 rounded-md px-1 py-0.5 text-center"
                style={{ verticalAlign: "baseline" }}
              />
            </span>
          );
        } else if (part.startsWith("_FRACTION")) {
          // Render nested fraction with its own input handling
          return (
            <span key={makeKey("sqrt-fraction", part, idx)}>
              {renderFraction(part, parentIndex, `_SQRT(${value})`)}
            </span>
          );
        } else {
          const cleaned = (part as string).replace(/\\\(|\\\)/g, "");
          return (
            <span
              key={makeKey("sqrt-latex", part, idx)}
              className="inline-block"
            >
              <ImTexRender content={cleaned} images={new Map()} />
            </span>
          );
        }
      });
    };

    return (
      <span
        className="relative mx-0.5 inline-flex"
        style={{ verticalAlign: "baseline" }}
      >
        <span className="absolute -left-1 bottom-0 h-3 w-[2px] rotate-[-25deg] bg-black"></span>
        <span className="flex flex-wrap items-baseline border-l-2 border-t-2 border-black px-1 pt-0.5">
          {renderSqrtContent(content)}
        </span>
      </span>
    );
  };

  // parseAndRenderString intentionally uses the current renderFraction/renderSqrt
  // implementations; we keep its identity stable so effects depending on it won't
  // re-run unnecessarily.
  const parseAndRenderString = useCallback((inputString: string) => {
    setParseError(null);
    let partsTemp: string[] = [];
    try {
      partsTemp = splitString(inputString);
    } catch (err) {
      setParseError("Failed to parse answer content. Rendering as plain text.");
      partsTemp = [inputString];
    }
    const newOutputElements: JSX.Element[][] = [[]];
    let currentLine: JSX.Element[] = [];

    for (let i = 0; i < partsTemp.length; i++) {
      const part = partsTemp[i];

      if (part === "_NEWLINE") {
        newOutputElements.push([]);
        currentLine = [];
        continue;
      } else if (part.startsWith("_FRACTION")) {
        currentLine.push(
          <span key={makeKey("fraction", part, i)}>
            {renderFraction(part, i)}
          </span>
        );
      } else if (part.startsWith("_SQRT")) {
        currentLine.push(
          <span key={makeKey("sqrt", part, i)}>{renderSqrt(part, i)}</span>
        );
      } else if (part.startsWith("{{{") && part.endsWith("}}}")) {
        const value = part.slice(3, -3);
        currentLine.push(
          <span
            key={makeKey("input-wrapper", part, i)}
            className="inline-flex shrink-0"
            style={{ verticalAlign: "baseline" }}
          >
            <input
              ref={setInputRef(i)}
              type="text"
              className="mx-0.5 w-20 rounded-md px-1 py-0.5 text-center"
              value={value !== "?" ? value : ""}
              onChange={e => handleInputChange(e, i)}
              style={{ verticalAlign: "baseline" }}
            />
          </span>
        );
      } else {
        const cleaned = (part as string).replace(/\\\(|\\\)/g, "");
        currentLine.push(
          <span key={makeKey("text", part, i)} className="inline-block">
            <ImTexRender content={cleaned} images={new Map()} />
          </span>
        );
      }

      newOutputElements[newOutputElements.length - 1] = currentLine;
    }

    setOutputElements(
      newOutputElements.map((line, index) => {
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
      })
    );

    partsRef.current = partsTemp;
  // eslint-disable-next-line react-hooks/exhaustive-deps -- renderFraction and renderSqrt are stable internal functions
  }, []);

  useEffect(() => {
    parseAndRenderString(curValue);
  }, [curValue, parseAndRenderString]);

  useEffect(() => {
    if (focusIndexRef.current !== null) {
      const inputEl = inputRefsMap.current.get(focusIndexRef.current);
      if (inputEl) {
        inputEl.focus();
        // Move cursor to end of input
        const length = inputEl.value.length;
        inputEl.setSelectionRange(length, length);
      }
    }
  }, [outputElements]);

  return (
    <div className="flex flex-col overflow-x-auto">
      {parseError
        ? (
            <div className="mb-2 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {parseError}
            </div>
          )
        : (
            <div ref={containerRef}>{outputElements}</div>
          )}
    </div>
  );
};

export { AnswerContentFill };
