'use client';
import { useEffect, useRef, useState } from 'react';
import {
  IoAdd,
  IoChevronBack,
  IoChevronForward,
  IoDownload,
  IoFitness,
  IoPlaySkipBack,
  IoPlaySkipForward,
  IoPrint,
  IoRefresh,
  IoRemove
} from 'react-icons/io5';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export default function PdfReader({ url }: { url: string }) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [rotation, setRotation] = useState<number>(0);
  const [fitToWidth, setFitToWidth] = useState(false);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update container width on resize
  useEffect(() => {
    const updateContainerWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth - 32); // Account for padding
      }
    };

    updateContainerWidth();
    window.addEventListener('resize', updateContainerWidth);
    return () => window.removeEventListener('resize', updateContainerWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }

  function onDocumentLoadError(error: Error): void {
    console.error('Error loading PDF:', error);
  }

  // Navigation functions
  const goToNextPage = () => {
    if (numPages && pageNumber < numPages) {
      setPageNumber(pageNumber + 1);
    }
  };

  const goToPreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const goToFirstPage = () => {
    setPageNumber(1);
  };

  const goToLastPage = () => {
    if (numPages) {
      setPageNumber(numPages);
    }
  };

  const goToPage = (page: number) => {
    if (numPages && page >= 1 && page <= numPages) {
      setPageNumber(page);
    }
  };

  // Zoom functions
  const zoomIn = () => {
    setScale(prevScale => Math.min(prevScale + 0.1, 3.0));
    setFitToWidth(false);
  };

  const zoomOut = () => {
    setScale(prevScale => Math.max(prevScale - 0.1, 0.5));
    setFitToWidth(false);
  };

  const resetZoom = () => {
    setScale(1.0);
    setFitToWidth(false);
  };

  const toggleFitToWidth = () => {
    setFitToWidth(!fitToWidth);
    if (!fitToWidth) {
      setScale(1.0);
    }
  };

  // Rotation function
  const rotateClockwise = () => {
    setRotation(prevRotation => (prevRotation + 90) % 360);
  };

  // Download function
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = url;
    link.download = 'document.pdf';
    link.click();
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-full max-h-[85vh] bg-gray-100">
      {/* Main Content */}
      <div className="flex w-full flex-1 flex-col">
        {/* Toolbar */}
        <div className="border-b bg-white p-2 shadow-sm sm:px-4 sm:py-3">
          <div className="flex items-center justify-between">
            {/* Left section - Navigation */}
            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={goToFirstPage}
                  disabled={pageNumber <= 1}
                  className="hidden rounded p-1.5 transition-colors hover:bg-gray-100 disabled:opacity-50 sm:p-2 lg:block"
                  title="First Page"
                >
                  <IoPlaySkipBack size={16} />
                </button>
                <button
                  type="button"
                  onClick={goToPreviousPage}
                  disabled={pageNumber <= 1}
                  className="rounded p-1.5 transition-colors hover:bg-gray-100 disabled:opacity-50 sm:p-2"
                  title="Previous Page"
                >
                  <IoChevronBack className="size-4 sm:size-5" />
                </button>
                <div className="mx-1 flex items-center space-x-1 sm:mx-2 sm:space-x-2">
                  <input
                    type="number"
                    value={pageNumber}
                    onChange={e => goToPage(Number.parseInt(e.target.value))}
                    className="w-12 rounded border p-1 text-center text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-16 sm:px-2"
                    min="1"
                    max={numPages}
                  />
                  <span className="text-xs text-gray-600 sm:text-sm">
                    of
                    {' '}
                    {numPages}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={goToNextPage}
                  disabled={numPages ? pageNumber >= numPages : true}
                  className="rounded p-1.5 transition-colors hover:bg-gray-100 disabled:opacity-50 sm:p-2"
                  title="Next Page"
                >
                  <IoChevronForward className="size-4 sm:size-5" />
                </button>
                <button
                  type="button"
                  onClick={goToLastPage}
                  disabled={numPages ? pageNumber >= numPages : true}
                  className="hidden rounded p-1.5 transition-colors hover:bg-gray-100 disabled:opacity-50 sm:p-2 lg:block"
                  title="Last Page"
                >
                  <IoPlaySkipForward size={16} />
                </button>
              </div>
            </div>

            {/* Right section - Controls */}
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={zoomOut}
                className="rounded p-1.5 transition-colors hover:bg-gray-100 sm:p-2"
                title="Zoom Out"
              >
                <IoRemove className="size-4 sm:size-5" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                className="min-w-12 rounded px-2 py-1 text-center text-xs text-gray-600 transition-colors hover:bg-gray-100 sm:min-w-16 sm:px-3 sm:text-sm"
                title="Reset Zoom"
              >
                {Math.round(scale * 100)}
                %
              </button>
              <button
                type="button"
                onClick={zoomIn}
                className="rounded p-1.5 transition-colors hover:bg-gray-100 sm:p-2"
                title="Zoom In"
              >
                <IoAdd className="size-4 sm:size-5" />
              </button>
              <button
                type="button"
                onClick={toggleFitToWidth}
                className={`rounded p-1.5 transition-colors hover:bg-gray-100 sm:p-2 ${fitToWidth ? 'bg-blue-100' : ''}`}
                title="Fit to Width"
              >
                <IoFitness className="size-4 sm:size-5" />
              </button>
              <button
                type="button"
                onClick={rotateClockwise}
                className="rounded p-1.5 transition-colors hover:bg-gray-100 sm:p-2"
                title="Rotate"
              >
                <IoRefresh className="size-4 sm:size-5" />
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="hidden rounded p-1.5 transition-colors hover:bg-gray-100 sm:block sm:p-2"
                title="Print"
              >
                <IoPrint className="size-4 sm:size-5" />
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="rounded p-1.5 transition-colors hover:bg-gray-100 sm:p-2"
                title="Download"
              >
                <IoDownload className="size-4 sm:size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* PDF Viewer */}
        <div ref={containerRef} className="flex-1 overflow-auto bg-gray-200 p-2 sm:p-4">
          <div className="flex justify-center">
            <div className="bg-white shadow-lg">
              <Document
                file={url}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={
                  <div className="flex items-center justify-center p-8">
                    <div className="size-8 animate-spin rounded-full border-b-2 border-blue-500"></div>
                  </div>
                }
              >
                <Page
                  pageNumber={pageNumber}
                  scale={fitToWidth ? undefined : scale}
                  width={fitToWidth ? containerWidth : undefined}
                  rotate={rotation}
                  loading={
                    <div className="flex items-center justify-center p-8">
                      <div className="size-6 animate-spin rounded-full border-b-2 border-blue-500"></div>
                    </div>
                  }
                />
              </Document>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="border-t bg-white px-2 py-1 sm:px-4 sm:py-2">
          <div className="flex items-center justify-between text-xs text-gray-600 sm:text-sm">
            <span>
              Page
              {' '}
              {pageNumber}
              {' '}
              of
              {' '}
              {numPages}
            </span>
            <div className="flex space-x-2 sm:space-x-4">
              <span>
                Scale:
                {' '}
                {Math.round(scale * 100)}
                %
              </span>
              <span className="hidden sm:inline">
                Rotation:
                {' '}
                {rotation}
                °
              </span>
              <span className="text-green-600">Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
