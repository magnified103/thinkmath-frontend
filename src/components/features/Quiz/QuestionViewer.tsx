"use client";
import type { QuestionDetailData } from "@/types";
import Image from "next/image";
import { type Dispatch, type SetStateAction, useState } from "react";
import { IoMdMore } from "react-icons/io";
import Attachment from "@/assets/icons/features/attachment.svg";
import { ImTexRender } from "@/components/basics";
import { Table } from "@/components/basics/Table";
import { MetadataPreview } from "./MetadataPreview";

type QuestionViewerProps = {
  index: number;
  question: QuestionDetailData;
  setQuestions: Dispatch<SetStateAction<QuestionDetailData[]>>;
  menuIndex: number | null;
  menuRef: React.RefObject<HTMLDivElement> | null;
  isPreview?: boolean;
  toggleMenu: (index: number) => void;
};

export function QuestionViewer({
  index,
  question,
  setQuestions,
  menuIndex,
  menuRef,
  isPreview = false,
  toggleMenu,
}: QuestionViewerProps) {
  const [metaDataPreview, setMetaDataPreview] = useState<string[]>([]);
  console.log("question", question);
  return (
    <div
      key={question.id}
      className="relative mt-5 rounded-xl bg-[#FFFAF0] p-4"
    >
      <>
        {metaDataPreview.length > 0 && (
          <MetadataPreview
            urls={metaDataPreview}
            onClose={() => {
              setMetaDataPreview([]);
            }}
          />
        )}
        {isPreview
          ? (
              <></>
            )
          : (
              <div className="relative w-full">
                <button
                  type="button"
                  className="absolute right-0 top-0"
                  onClick={() => toggleMenu(index)}
                >
                  <IoMdMore size={18} />
                </button>
                {menuIndex === index && (
                  <div
                    ref={menuRef}
                    className="absolute right-0 top-8 z-10 rounded-lg bg-white p-2 shadow-lg"
                  >
                    <button
                      type="button"
                      className="w-full px-2 py-1 text-left text-sm hover:bg-gray-200"
                      onClick={() => {
                        setQuestions(prev =>
                          prev.map((prevQuestion, prevIndex) =>
                            prevIndex === index
                              ? { ...prevQuestion, edit: true }
                              : prevQuestion
                          )
                        );
                        toggleMenu(index);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="w-full px-2 py-1 text-left text-sm hover:bg-gray-200"
                      onClick={() => {
                        setQuestions(prev =>
                          prev.filter((_, prevIndex) => prevIndex !== index)
                        );
                        toggleMenu(index);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
        <b>{`Question ${index + 1}`}</b>
        {`: `}
        <div className="max-h-[500px] w-full overflow-y-auto pr-7">
          {(() => {
            if (question.questionMetadata.length > 0) {
              const images = new Map<number, string>();
              question.questionMetadata.forEach((metadata, index) => {
                images.set(metadata.orderIndex, metadata.dataLink);
              });
              return (
                <ImTexRender
                  images={images}
                  content={question.createDto.questionText}
                />
              );
            } else {
              return (
                <ImTexRender
                  content={question.createDto.questionText}
                  images={new Map()}
                />
              );
            }
          })()}
        </div>
        {/* {question.questionMetadata?.length > 0 && (
          <div className="mb-4 grid max-h-[400px] w-full grid-cols-3 gap-2 overflow-y-auto rounded-lg border border-gray-300 p-2 sm:grid-cols-4 md:grid-cols-5">
            {question.questionMetadata?.map((metadata) => (
              <div
                className="relative aspect-square w-full"
                key={metadata.dataLink}
              >
                <div className="group relative size-full cursor-pointer overflow-hidden rounded-md">
                  <Image
                    src={metadata.dataLink}
                    alt="metadata preview"
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="100vw"
                  />
                  <button
                    type="button"
                    className="absolute inset-0 flex items-center justify-center bg-black/0 text-transparent transition-all duration-300 group-hover:bg-opacity-60 group-hover:text-white"
                    onClick={() => {
                      setMetaDataPreview([metadata.dataLink]);
                    }}
                  >
                    <span className="font-medium">Preview</span>
                  </button>
                </div>
                <div className="absolute top-0 m-2 aspect-square rounded-md bg-amberGold px-2 text-lg text-white">
                  {metadata.orderIndex}
                </div>
              </div>
            ))}
          </div>
        )} */}
        <div className="my-2 max-h-[500px] overflow-y-auto rounded-lg border border-[#c2994d] bg-[#ffe6b8] p-2 px-4 pr-7">
          <b>Answer Explanation</b>
          {`: `}
          {(() => {
            if (question.solutionMetadata.length > 0) {
              const images = new Map<number, string>();
              question.solutionMetadata.forEach((metadata, index) => {
                images.set(index + 1, metadata.dataLink);
              });
              return (
                <ImTexRender
                  images={images}
                  content={question.createDto.description || "No explanation"}
                />
              );
            } else {
              return (
                <ImTexRender
                  content={question.createDto.description || "No explanation"}
                  images={new Map()}
                />
              );
            }
          })()}
        </div>
        <p className="mb-2">
          <b>Score: </b>
          {`${question.score}`}
        </p>

        {question.file && (
          <div className="mb-2 flex items-center gap-2">
            <Image src={Attachment} width={20} height={20} alt="Attachment" />
            <span>Image Attachment</span>
          </div>
        )}
        <p className="text-sm">
          {`Type: ${
            question.createDto.type === "MULTIPLE_CHOICE" ? "Choice" : "Fill"
          }`}
        </p>
        {question.questionChoices.length > 0 && (
          <Table
            data={question.questionChoices.map(choice =>
              question.createDto.type === "MULTIPLE_CHOICE"
                ? {
                    answer: choice.choice,
                    correct: (
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={choice.isCorrect}
                        readOnly
                      />
                    ),
                    metadata: (
                      <button
                        type="button"
                        className="my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
                        onClick={() => {
                          setMetaDataPreview([choice.image]);
                        }}
                      >
                        Preview
                      </button>
                    ),
                  }
                : {
                    answer: choice.choice,
                    correct: (
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={choice.isCorrect}
                        readOnly
                      />
                    ),
                  }
            )}
          />
        )}
      </>
    </div>
  );
}
