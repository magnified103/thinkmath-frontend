"use client";

import type { ReactNode } from "react";
import type { QuestionMetadata } from "@/types";
import Image from "next/image";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import { ImTexRender } from "@/components";

export type ViewAnswerPrintProps = {
  questionContent?: ReactNode;
  answerContent?: ReactNode;
  currentQuestion?: string;
  listImgs?: {
    questionMetadata: QuestionMetadata[];
    solutionMetadata: QuestionMetadata[];
  };
  type: "FillInBlank" | "Multichoice";
};

const ViewAnswerPrint = ({
  questionContent,
  answerContent,
  currentQuestion,
  listImgs,
  type,
}: ViewAnswerPrintProps) => {
  const intl = useIntl();
  const imgQuestions = listImgs?.questionMetadata?.map(item => item.dataLink);

  const renderImg = (images: string[]) => {
    if (!images) {
      return null;
    }
    return (
      <>
        {images.map((src, index) => (
          <div
            key={src}
            className={twMerge(
              "relative rounded-lg object-contain p-2 group select-none",
              questionContent === "{{{}}}"
                ? "w-full h-auto mb-4"
                : images.length === 1
                  ? "w-auto h-[20vh]"
                  : "w-auto h-full max-w-[350px]"
            )}
          >
            <Image
              src={src}
              alt={`Image ${index + 1}`}
              width={questionContent === "{{{}}}" ? 1000 : 500}
              height={questionContent === "{{{}}}" ? 1000 : 500}
              onContextMenu={e => e.preventDefault()}
              onDragStart={e => e.preventDefault()}
              className={twMerge(
                "object-contain",
                questionContent === "{{{}}}"
                  ? "w-auto h-[50vh]"
                  : "w-auto h-[25vh]"
              )}
            />
          </div>
        ))}
      </>
    );
  };

  return (
    <div className="z-10 flex h-full flex-col items-center justify-center rounded-3xl border-2 border-black bg-white px-3">
      <div className="my-3 flex w-fit justify-center whitespace-nowrap px-3 py-1 text-2xl font-bold">
        {intl.formatMessage({ id: "lesson.text.question" })}
        {currentQuestion}
      </div>
      <div className="w-full flex-1">
        <div
          className={twMerge(
            "custom-justify w-full",
            (!imgQuestions || imgQuestions.length === 0) &&
            "flex flex-col justify-center min-h-full"
          )}
        >
          {questionContent !== "{{{}}}" && (
            <div
              className={`select-none text-lg ${
                !imgQuestions || imgQuestions?.length === 0 ? "flex-1" : ""
              }`}
            >
              {imgQuestions && imgQuestions.length > 0
                ? (
                    (() => {
                      const images = new Map<number, string>();
                      imgQuestions.forEach((dataLink, index) => {
                        images.set(index + 1, dataLink);
                      });

                      return (
                        <ImTexRender
                          images={images}
                          content={questionContent as string}
                        />
                      );
                    })()
                  )
                : (
                    <ImTexRender
                      images={new Map()}
                      content={questionContent as string}
                    />
                  )}
            </div>
          )}
        </div>
      </div>
      <div
        className={`mb-10 h-fit select-none ${
          type === "FillInBlank" ? "w-fit" : "w-full"
        }`}
      >
        {answerContent}
      </div>
    </div>
  );
};

export { ViewAnswerPrint };
