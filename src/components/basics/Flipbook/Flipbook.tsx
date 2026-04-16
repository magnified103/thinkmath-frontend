"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";

// Dynamically import pdfjs-dist only on client side
let pdfjsLib: any = null;

if (typeof window !== "undefined") {
  import("pdfjs-dist").then((pdfjs) => {
    pdfjsLib = pdfjs;
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
  });
}

const A4WIDTH = 210;
const A4HEIGHT = 297;
const A4RATIO = A4WIDTH / A4HEIGHT;

type FlipbookProps = {
  pdfUrl: string;
};

const Flipbook = ({ pdfUrl }: FlipbookProps) => {
  const [pdfData, setPdfData] = useState<any | null>(null);
  const [renderPages, setRenderPages] = useState<Map<number, string>>(
    new Map()
  );
  const [currentPage, setCurrentPage] = useState(2);
  const [flipSize, setFlipSize] = useState({ width: 0, height: 0 });
  const [isReady, setIsReady] = useState(false);
  const [isPdfjsLoaded, setIsPdfjsLoaded] = useState(false);
  const flip = useRef<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for pdfjs to load on client side
    let timeoutId: NodeJS.Timeout;
    const checkPdfjsLoaded = () => {
      if (pdfjsLib) {
        setIsPdfjsLoaded(true);
      } else {
        timeoutId = setTimeout(checkPdfjsLoaded, 100);
      }
    };
    checkPdfjsLoaded();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isPdfjsLoaded || !pdfjsLib) {
      return;
    }

    (async () => {
      const loader = await pdfjsLib.getDocument(pdfUrl).promise;
      setPdfData(loader);
      setIsReady(true);
    })();
  }, [pdfUrl, isPdfjsLoaded]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  async function renderPage(pageNum: number) {
    if (!pdfData || renderPages.has(pageNum)) {
      return;
    }

    const page = await pdfData.getPage(pageNum);
    const viewport = page.getViewport({
      scale: 1,
    });
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({
      canvasContext: context!,
      viewport,
    }).promise;

    const dataUrl = canvas.toDataURL();
    setRenderPages((prevPage) => {
      const newRenderPages = new Map(prevPage);
      newRenderPages.set(pageNum, dataUrl);
      return newRenderPages;
    });
  }

  useEffect(() => {
    if (!pdfData) {
      return;
    }
    (async () => {
      const pageLoader = [currentPage - 1, currentPage, currentPage + 1].filter(
        pageNum => pageNum > 0 && pageNum <= pdfData.numPages
      );

      for (const page of pageLoader) {
        await renderPage(page);
      }
    })();
  }, [pdfData, currentPage, renderPage, renderPages]);

  useEffect(() => {
    function resize() {
      if (!divRef.current) {
        return;
      }
      setIsVisible(true);
      const deviceWidth = divRef.current.offsetWidth;
      const width = deviceWidth * 0.5;
      const height = width / A4RATIO;
      setFlipSize({ width, height });
    }
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div
      className="flex justify-end"
      ref={divRef}
      style={{
        transition: "transform 0.25s ease",
      }}
    >
      {isVisible && isPdfjsLoaded && (
        <>
          {isReady && (
            <HTMLFlipBook
              maxShadowOpacity={0.5}
              width={flipSize.width}
              height={flipSize.height}
              showCover
              onFlip={e => setCurrentPage(e.data + 1)}
              ref={flip}
              className=""
              style={{ height: "50px" }}
              startPage={0}
              size="fixed"
              minWidth={0}
              maxWidth={0}
              minHeight={0}
              maxHeight={0}
              drawShadow={false}
              flippingTime={1000}
              usePortrait={false}
              startZIndex={0}
              autoSize={false}
              mobileScrollSupport={false}
              clickEventForward={false}
              useMouseEvents
              swipeDistance={0}
              showPageCorners={false}
              disableFlipByClick={false}
            >
              {Array.from({ length: pdfData?.numPages || 0 }, (_, index) => (
                <div
                  key={index}
                  className="flex size-full items-center justify-center bg-slate-600 p-[5px] shadow-xl"
                >
                  {renderPages.has(index + 1)
                    ? (
                        <Image
                          src={renderPages.get(index + 1) || ""}
                          width={0}
                          height={0}
                          alt=""
                          className="h-full w-auto shadow-inner md:shadow-lg"
                        />
                      )
                    : (
                        <div>Loading...</div>
                      )}
                </div>
              ))}
            </HTMLFlipBook>
          )}
        </>
      )}
    </div>
  );
};

export { Flipbook };
