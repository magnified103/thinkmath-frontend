"use client";
import type { ReactNode } from "react";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import React from "react";
import { LatexConverter } from "@/utils/converter/latex";

const config = {
  loader: { load: ["[tex]/html"] },
  tex: {
    packages: { "[+]": ["html"] },
    inlineMath: [
      ["$", "$"],
      ["\\(", "\\)"],
    ],
    displayMath: [
      ["$$", "$$"],
      ["\\[", "\\]"],
    ],
  },
};

const converter = new LatexConverter();

type ViewContentProps = {
  content: ReactNode;
};

const ViewContent = ({ content }: ViewContentProps) => {
  const [convertedContent, setConvertedContent] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    let mounted = true;

    const convertLatex = async () => {
      try {
        const result = await converter.convert(content?.toString() || "");
        if (mounted) {
          setConvertedContent(result);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to convert latex:", error);
        if (mounted) {
          setConvertedContent(content?.toString() || ""); // Fallback to original
          setIsLoading(false);
        }
      }
    };

    convertLatex();

    return () => {
      mounted = false;
    };
  }, [content]);

  if (isLoading) {
    return <div className="text-gray-400">Loading...</div>;
  }

  return (
    <MathJaxContext version={3} config={config}>
      <MathJax hideUntilTypeset="first">
        {convertedContent.replace(/\\\\/g, "\\")}
      </MathJax>
    </MathJaxContext>
  );
};

export default ViewContent;
