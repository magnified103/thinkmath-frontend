"use client";
import Image from "next/image";
import React, { type ReactNode, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { LatexViewer } from "../Latex/LatexViewer";
import { Modal } from "../Modal";

export type ImTexRenderProps = {
  images: Map<number, string>;
  content?: ReactNode;
  previewImage?: boolean;
};

// Simple hash function for deterministic key generation
const simpleHash = (s: string): number => {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = (hash << 5) - hash + s.charCodeAt(i);
    hash |= 0;
  }
  return hash;
};

const makeKey = (prefix: string, content: string, idx: number): string => {
  return `${prefix}-${simpleHash(content)}-${idx}`;
};

type TikZRendererProps = {
  code: string;
  className?: string;
  libraries?: string; // e.g. "calc,arrows.meta"
};

// Shared, module-level helpers to avoid duplicated polling and batch work
let tikzReadyPromise: Promise<void> | null = null;
const waitForTikz = (): Promise<void> => {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  if (window.tikzjax) {
    return Promise.resolve();
  }
  if (!tikzReadyPromise) {
    tikzReadyPromise = new Promise<void>((resolve) => {
      const start = Date.now();
      const interval = window.setInterval(() => {
        if (window.tikzjax || Date.now() - start > 5000) {
          window.clearInterval(interval);
          resolve();
        }
      }, 120);
    });
  }
  return tikzReadyPromise;
};

let scheduleRenderTimer: number | null = null;
const scheduleGlobalTikzProcess = () => {
  if (typeof window === "undefined") {
    return;
  }
  if (scheduleRenderTimer != null) {
    return;
  }
  scheduleRenderTimer = window.setTimeout(() => {
    scheduleRenderTimer = null;
    try {
      // Our shim's render() will (re)process all text/tikz scripts efficiently in one pass
      // Pass a dummy element to satisfy typings; shim ignores the parameter.
      const dummy = document.createElement("div");
      window.tikzjax?.render(dummy);
    } catch {}
  }, 0);
};

export function TikZRenderer({
  code,
  className = "",
  libraries = "calc,arrows.meta",
}: TikZRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<{ interval?: number; timeout?: number }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const debounceRef = useRef<number | null>(null);

  const ensureTikzReady = React.useCallback(async (cb: () => void) => {
    await waitForTikz();
    if (window.tikzjax) {
      cb();
    } else {
      setIsLoading(false);
      if (containerRef.current) {
        containerRef.current.innerHTML =
          '<p style="color:#b91c1c">TikZJax not loaded. Please try again.</p>';
      }
    }
  }, []);

  const renderTikz = React.useCallback(
    (raw: string) => {
      const code = raw ?? "";
      if (!containerRef.current) {
        return;
      }

      if (!code.trim()) {
        containerRef.current.innerHTML =
          '<p style="color:#6b7280;font-style:italic;">Please enter some TikZ code</p>';
        return;
      }

      setIsLoading(true);

      // Clear previous content and old script
      containerRef.current.innerHTML = '<p class="loading">Rendering...</p>';
      const prev = containerRef.current.querySelector(
        'script[type="text/tikz"]'
      );
      if (prev) {
        prev.remove();
      }

      // Create new script node
      const script = document.createElement("script");
      script.type = "text/tikz";
      if (libraries) {
        script.setAttribute("data-tikz-libraries", libraries);
      }
      script.textContent = code;

      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(script);

      ensureTikzReady(() => {
        try {
          // Batch all instances into a single processing pass
          scheduleGlobalTikzProcess();
        } finally {
          setIsLoading(false);
        }
      });
    },
    [libraries, ensureTikzReady]
  );

  // Only render when visible to avoid offscreen work
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      // Fallback: render immediately
      renderTikz(code);
      return () => {};
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
    };
  }, [code, renderTikz]);

  // Debounce actual render to coalesce rapid updates
  useEffect(() => {
    if (!isVisible) {
      return;
    }
    if (debounceRef.current != null) {
      window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => {
      renderTikz(code);
      debounceRef.current = null;
    }, 50);
    const timers = timersRef.current;
    return () => {
      if (timers.interval) {
        window.clearInterval(timers.interval);
      }
      if (timers.timeout) {
        window.clearTimeout(timers.timeout);
      }
    };
  }, [code, renderTikz, isVisible]);

  return (
    <div
      id="output"
      ref={containerRef}
      className={twMerge(code.trim() === "" ? "output-empty" : "", className)}
      aria-busy={isLoading}
    />
  );
}

export function ImTexRender({
  images,
  content,
  previewImage = true,
}: ImTexRenderProps) {
  const [preview, setPreview] = useState<string | null>(null);

  function parseString(input: string) {
    const result: Array<
      ["text", string] | ["image", number, number?] | ["tikz", string]
    > = [];

    // Handle both tikzpicture blocks and images
    const tikzRegex = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
    const imageRegex = /_IMAGE\((\d+)\)(?:\[(\d+(?:\.\d+)?)\])?/g;

    let lastIndex = 0;
    const allMatches: Array<{
      type: "tikz" | "image";
      index: number;
      match: RegExpExecArray;
      content?: string;
      size?: number;
    }> = [];

    // Find all tikzpicture matches
    let tikzMatch;
    // eslint-disable-next-line no-cond-assign
    while ((tikzMatch = tikzRegex.exec(input)) !== null) {
      allMatches.push({
        type: "tikz",
        index: tikzMatch.index,
        match: tikzMatch,
        content: tikzMatch[0],
      });
    }

    // Find all image matches
    let imageMatch;
    // eslint-disable-next-line no-cond-assign
    while ((imageMatch = imageRegex.exec(input)) !== null) {
      allMatches.push({
        type: "image",
        index: imageMatch.index,
        match: imageMatch,
        content: Number.parseInt(imageMatch[1]).toString(),
        size: imageMatch[2] ? Number.parseFloat(imageMatch[2]) : undefined,
      });
    }

    // Sort matches by their position in the string
    allMatches.sort((a, b) => a.index - b.index);

    // Build result array
    allMatches.forEach((match) => {
      // Add text before this match
      if (match.index > lastIndex) {
        const textContent = input.slice(lastIndex, match.index).trim();
        if (textContent) {
          result.push(["text", textContent]);
        }
      }

      // Add the match itself
      if (match.type === "tikz") {
        result.push(["tikz", match.content || ""]);
        lastIndex = match.index + match.match[0].length;
      } else if (match.type === "image") {
        const imageIndex = Number.parseInt(match.content || "0");
        result.push(["image", imageIndex, match.size]);
        lastIndex = match.index + match.match[0].length;
      }
    });

    // Add remaining text
    if (lastIndex < input.length) {
      const remainingText = input.slice(lastIndex).trim();
      if (remainingText) {
        result.push(["text", remainingText]);
      }
    }

    return result;
  }

  const parsedContent = parseString(content as string);

  const renderImg = () => {
    if (!images || images.size === 0) {
      return null;
    }

    if (typeof document === "undefined") {
      return null;
    }

    return (
      <>
        {Array.from(images.values()).map((src, index) => (
          <div
            key={makeKey("img-div", src, index)}
            className={twMerge(
              "relative rounded-lg object-contain p-2 group select-none group",
              content === "{{{}}}"
                ? "w-full h-auto mb-4"
                : images.size === 1
                  ? "w-auto"
                  : "w-auto h-full max-w-[350px]"
            )}
          >
            <Image
              key={makeKey("img", src, index)}
              src={src}
              alt={`Image ${index + 1}`}
              width={content === "{{{}}}" ? 1000 : 500}
              height={content === "{{{}}}" ? 1000 : 500}
              onContextMenu={e => e.preventDefault()}
              onDragStart={e => e.preventDefault()}
              className={twMerge(
                "object-contain",
                content === "{{{}}}" ? "w-full h-auto" : "w-auto h-[25vh]"
              )}
            />
            {content !== "{{{}}}" && previewImage && (
              <button
                type="button"
                className={twMerge(
                  "absolute inset-0 z-20 flex w-full items-center justify-center rounded-lg bg-black/0 text-transparent transition-all duration-300 group-hover:bg-black/40 group-hover:text-white"
                )}
                onClick={() => {
                  setPreview(src);
                }}
              >
                <span className="text-base font-medium">View</span>
              </button>
            )}
          </div>
        ))}
      </>
    );
  };

  if (content === "{{{}}}") {
    return renderImg();
  }

  return (
    <div
      className="flex w-full select-none flex-col items-center justify-center py-2"
      onContextMenu={e => e.preventDefault()}
    >
      {preview && (
        <Modal
          isOpen={Boolean(preview)}
          onClose={() => setPreview(null)}
          dialogPanelClassName="md:w-full aspect-video"
          containerClassName="w-10/12 xl:w-8/12"
          parentClassName="h-full"
        >
          <div className="relative size-full">
            {preview && (
              <Image
                src={preview ?? ""}
                alt="question"
                fill
                quality={100}
                className="size-full rounded-lg object-contain"
              />
            )}
          </div>
        </Modal>
      )}
      {parsedContent.map((item, index) => {
        if (item[0] === "text") {
          return (
            <div
              className="w-full select-none"
              key={makeKey("text", item[1], index)}
              onContextMenu={e => e.preventDefault()}
            >
              <LatexViewer
                latex={item[1]}
                overflow={false}
                centered={(content?.toString() ?? "").length <= 50}
              />
            </div>
          );
        } else if (item[0] === "tikz") {
          const tikzCode = item[1];
          return (
            <div
              key={`tikz-${simpleHash(tikzCode)}`}
              className="my-4 flex w-full select-none justify-center"
              onContextMenu={e => e.preventDefault()}
            >
              <TikZRenderer code={tikzCode} />
            </div>
          );
        } else {
          const imageIndex = item[1];
          const customSize = item[2];
          if (images.has(imageIndex)) {
            const imageHeight = customSize
              ? `${Math.round(customSize * 20)}vh`
              : content === "{{{}}}"
                ? "auto"
                : images.values().toArray().length === 1
                  ? "20vh"
                  : "25vh";

            return (
              <button
                type="button"
                key={`image-button-${imageIndex}`}
                className={twMerge(
                  "relative rounded-lg object-contain p-2 group select-none group",
                  previewImage ? "cursor-pointer" : "cursor-default",
                  content === "{{{}}}"
                    ? "w-full h-auto mb-4"
                    : images.values().toArray().length === 1
                      ? `w-auto`
                      : "w-auto h-full max-w-[350px]"
                )}
                style={customSize ? { height: imageHeight } : undefined}
              >
                <Image
                  src={images.get(imageIndex) || ""}
                  alt={`Image ${imageIndex}`}
                  width={content === "{{{}}}" ? 1000 : 500}
                  height={content === "{{{}}}" ? 1000 : 500}
                  onContextMenu={e => e.preventDefault()}
                  onDragStart={e => e.preventDefault()}
                  className={twMerge(
                    "object-contain",
                    content === "{{{}}}"
                      ? "w-full h-auto"
                      : customSize
                        ? "w-auto h-full"
                        : "w-auto h-[25vh]"
                  )}
                />
                {previewImage && (
                  <button
                    type="button"
                    className="absolute inset-0 z-20 flex w-full items-center justify-center rounded-lg bg-black/0 text-transparent transition-all duration-300 group-hover:bg-black/40 group-hover:text-white"
                    onClick={() => setPreview(images.get(imageIndex) || "")}
                  >
                    <span className="text-base font-medium">View</span>
                  </button>
                )}
              </button>
            );
          } else {
            return null;
          }
        }
      })}
      {parsedContent.every(item => item[0] === "text") &&
        images.size > 0 &&
        renderImg()}
    </div>
  );
}

declare global {
  // eslint-disable-next-line ts/consistent-type-definitions
  interface Window {
    tikzjax?: {
      render: (element: Element) => void;
    };
  }
}
