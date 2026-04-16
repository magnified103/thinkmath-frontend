"use client";
import Image from "next/image";
import { useState } from "react";
import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";
import { twMerge } from "tailwind-merge";

type QuestionMetadataGridProps = {
  questionMetadata: any[];
  onPreview: (url: string) => void;
  onDelete: (index: number) => void;
  onReorder: (updatedMetadata: any[]) => void;
};

export function QuestionMetadataGrid({
  questionMetadata,
  onPreview,
  onDelete,
  onReorder,
}: QuestionMetadataGridProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const handleDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    index: number
  ) => {
    setDragIndex(index);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = "move";
    }
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    index: number
  ) => {
    event.preventDefault();

    if (dragIndex === null || dragIndex === index) {
      return;
    }

    const updatedMetadata = [...questionMetadata];
    const draggedItem = updatedMetadata[dragIndex];
    const droppedItem = updatedMetadata[index];

    const tempOrderIndex = draggedItem.orderIndex;
    draggedItem.orderIndex = droppedItem.orderIndex;
    droppedItem.orderIndex = tempOrderIndex;

    updatedMetadata[dragIndex] = droppedItem;
    updatedMetadata[index] = draggedItem;

    onReorder(updatedMetadata);
    setDragIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
  };

  const swapImages = (index1: number, index2: number) => {
    const updatedMetadata = [...questionMetadata];
    const item1 = updatedMetadata[index1];
    const item2 = updatedMetadata[index2];

    const tempOrderIndex = item1.orderIndex;
    item1.orderIndex = item2.orderIndex;
    item2.orderIndex = tempOrderIndex;

    updatedMetadata[index1] = item2;
    updatedMetadata[index2] = item1;

    onReorder(updatedMetadata);
  };

  const swapWithNext = (index: number) => {
    if (index < questionMetadata.length - 1) {
      swapImages(index, index + 1);
    }
  };

  const swapWithPrevious = (index: number) => {
    if (index > 0) {
      swapImages(index, index - 1);
    }
  };

  const handleDelete = (index: number) => {
    const updatedMetadata = questionMetadata.filter((_, i) => i !== index);
    updatedMetadata.forEach((meta, i) => {
      meta.orderIndex = i + 1;
    });
    onDelete(index);
  };

  if (!questionMetadata?.length) {
    return null;
  }

  return (
    <div className="mb-4 grid max-h-[400px] w-full grid-cols-3 gap-2 overflow-y-auto rounded-lg border border-gray-300 p-2 sm:grid-cols-4 md:grid-cols-5">
      {questionMetadata.map((metadata, index) => (
        <div
          className={twMerge(
            "relative aspect-square w-full transition-all duration-200",
            dragIndex === index
              ? "bg-blue-100 border-blue-500 border-2"
              : "bg-white border-gray-300"
          )}
          key={metadata.dataLink}
          draggable
          onDragStart={event => handleDragStart(event, index)}
          onDragOver={handleDragOver}
          onDrop={event => handleDrop(event, index)}
          onDragEnd={handleDragEnd}
        >
          <div className="group relative size-full cursor-pointer overflow-hidden rounded-md">
            <Image
              src={metadata.dataLink}
              alt="metadata preview"
              fill
              style={{ objectFit: "cover" }}
              sizes="100vw"
            />
            <div className="absolute top-2 z-10 flex w-full justify-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {index > 0 && (
                <button
                  type="button"
                  className="flex items-center justify-center rounded-full bg-amberGold p-1 text-white duration-200 hover:scale-110"
                  onClick={() => swapWithPrevious(index)}
                >
                  <span className="text-lg">
                    <GrLinkPrevious />
                  </span>
                </button>
              )}
              {index < questionMetadata.length - 1 && (
                <button
                  type="button"
                  className="flex items-center justify-center rounded-full bg-amberGold p-1 text-white duration-200 hover:scale-110"
                  onClick={() => swapWithNext(index)}
                >
                  <span className="text-lg">
                    <GrLinkNext />
                  </span>
                </button>
              )}
            </div>
            <button
              type="button"
              className="absolute inset-0 flex items-center justify-center bg-black/0 text-transparent transition-all duration-300 group-hover:bg-black/60 group-hover:text-white"
              onClick={() => onPreview(metadata.dataLink)}
            >
              <span className="font-medium">Preview</span>
            </button>
          </div>
          <div className="absolute top-0 m-2 aspect-square rounded-md bg-amberGold px-2 text-lg text-white">
            {metadata.orderIndex}
          </div>
          <button
            type="button"
            className="absolute -right-2 -top-2 z-10 flex size-6 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition-colors duration-200 hover:bg-red-600"
            onClick={() => handleDelete(index)}
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}
