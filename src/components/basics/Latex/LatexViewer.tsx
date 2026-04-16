import { useEffect, useState } from "react";
import Latex from "react-latex-next";
import { LatexConverter } from "@/utils/converter/latex";
import { formatText } from "../../../core/index";
import "katex/dist/katex.min.css";

export type LatexViewerProps = {
  latex: string;
  overflow?: boolean;
  centered?: boolean;
};

const converter = new LatexConverter();

export function LatexViewer({
  latex,
  overflow = true,
  centered = false,
}: LatexViewerProps) {
  const [convertedLatex, setConvertedLatex] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    const convertLatex = async () => {
      try {
        const result = await converter.convert(latex);
        if (mounted) {
          setConvertedLatex(result);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to convert latex:", error);
        if (mounted) {
          setConvertedLatex(latex); // Fallback to original
          setIsLoading(false);
        }
      }
    };

    convertLatex();

    return () => {
      mounted = false;
    };
  }, [latex]);

  if (isLoading) {
    return <div className="text-gray-400">Loading...</div>;
  }

  return (
    <div
      className={
        overflow
          ? "h-auto overflow-x-auto overflow-y-hidden py-1"
          : centered
            ? "h-auto text-center"
            : "h-auto"
      }
    >
      <style>
        {`
        .latex-viewer-content * {
          font-family: KaTeX_Main, "Times New Roman", serif !important;
        }
        .latex-viewer-content .katex {
          font-size: 1em !important;
        }
        .latex-viewer-content .katex * {
          font-size: inherit !important;
        }
      `}
      </style>
      {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
      <div className="latex-viewer-content">
        <Latex>{formatText(convertedLatex)}</Latex>
      </div>
    </div>
  );
}
