"use client";

import type { QuestionMetadata } from "@/types";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { type ReactNode, useState } from "react";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import question from "@/assets/images/lesson/question.png";
import { ImTexRender, Modal } from "@/components/basics";

export type ViewHistoryAnswerProps = {
  imageMascot?: ReactNode;
  title?: string;
  questionTopicClassName?: string;
  answerClassName?: string;
  questionContent?: ReactNode;
  answerContent?: ReactNode;
  currentQuestion?: string;
  onNext?: () => void;
  onBack?: () => void;
  description?: string;
  listImgs?: {
    questionMetadata: QuestionMetadata[];
    solutionMetadata: QuestionMetadata[];
  };
  totalQuestion?: number;
  isAllowToViewDetail?: boolean;
  checkResize?: boolean;
  isFillInBlank?: boolean;
};

const ViewHistoryAnswer = ({
  imageMascot,
  title = "Daily Challenge",
  questionTopicClassName,
  answerClassName,
  questionContent,
  answerContent,
  description,
  currentQuestion,
  onNext,
  onBack,
  listImgs,
  totalQuestion,
  isAllowToViewDetail = false,
  checkResize = false,
  isFillInBlank = false,
}: ViewHistoryAnswerProps) => {
  const intl = useIntl();
  const imgQuestions = new Map<number, string>();
  if (listImgs?.questionMetadata) {
    listImgs.questionMetadata.forEach((question) => {
      imgQuestions.set(question.orderIndex, question.dataLink);
    });
  }
  const imgSolutions = listImgs?.solutionMetadata?.map(item => item.dataLink);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  return (
    <div>
      <Image
        src={question}
        alt="question"
        priority
        className="h-[95vh] w-full"
      />
      <div className="absolute left-1/2 top-0 mt-14 h-[calc(100vh-130px)] w-full -translate-x-1/2">
        <div className="ml-20 flex h-[95vh] flex-col items-center">
          <div className="text-4xl font-bold text-deepSkyBlue">{title}</div>
          <div className="mb-2 flex w-full items-center justify-between px-20">
            <div className="relative flex w-1/3 justify-end">{imageMascot}</div>
            <div className=" flex w-1/3 flex-col items-center gap-1">
              <span className="m-auto block w-fit whitespace-nowrap rounded-2xl bg-freshGreen px-3 py-1 text-white">
                {intl.formatMessage({ id: "lesson.text.question" })}
                {currentQuestion}
              </span>
              {isAllowToViewDetail && (
                <button
                  className="float-left w-fit whitespace-nowrap rounded-lg bg-amberGold px-5 py-1 font-bold lg:hidden"
                  type="button"
                  onClick={() => {
                    setIsOpenModal(true);
                  }}
                >
                  View Solution
                </button>
              )}
            </div>
            <div className="flex w-1/3 justify-center">
              {isAllowToViewDetail && (
                <button
                  className="float-left w-fit whitespace-nowrap rounded-lg bg-amberGold px-5 py-1 font-bold max-lg:hidden max-lg:px-1.5"
                  type="button"
                  onClick={() => {
                    setIsOpenModal(true);
                  }}
                >
                  View Solution
                </button>
              )}
            </div>
          </div>
          <div className="z-10 mx-1 flex h-[calc(100%-260px)] w-[78%]  flex-col items-center justify-center rounded-3xl border-2 border-black bg-white px-3 pt-2 lg:right-10 2xl:left-16">
            <div
              className={twMerge(
                "w-full overflow-y-auto",
                !checkResize ? "h-[calc(70%-42px)]" : "h-[calc(45%-42px)]",
                questionTopicClassName
              )}
            >
              <ImTexRender content={questionContent} images={imgQuestions} />
            </div>
            <div
              className={twMerge(
                "w-full select-none overflow-auto",
                answerClassName,
                !checkResize
                  ? `h-[calc(30%-42px)] ${
                    isFillInBlank && "md:pt-0 md:pl-0 pt-12 pl-32"
                  }`
                  : `h-[calc(70%-34px)] ${isFillInBlank && "pl-20 md:pl-0"}`
              )}
            >
              {answerContent}
            </div>
            <div className="mt-4 flex w-[calc(100%-48px)] items-center justify-between">
              <button
                type="button"
                onClick={onBack}
                className={`flex items-center gap-1 rounded-2xl bg-lightBlue px-3 py-0.5 text-xl font-semibold text-white hover:opacity-80 ${
                  currentQuestion && Number(currentQuestion) === 1
                    ? "invisible"
                    : ""
                }`}
              >
                <ChevronLeftIcon className="size-5" strokeWidth={3.5} />
                <span>{intl.formatMessage({ id: "common.button.back" })}</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className={`flex items-center gap-1 rounded-2xl bg-lightBlue px-3 py-0.5 text-xl font-semibold text-white hover:opacity-80 ${
                  currentQuestion && Number(currentQuestion) === totalQuestion
                    ? "invisible"
                    : ""
                }`}
              >
                <span>{intl.formatMessage({ id: "common.button.next" })}</span>
                <ChevronRightIcon className="size-5" strokeWidth={3.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Modal
        titleClassName="text-2xl font-semibold px-6 py-3"
        containerClassName="w-[70vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="max-h-[80vh] max-md:max-h-[70vh] md:w-full p-0"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] overflow-auto text-center m-auto p-6 pt-2"
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      >
        {!description
          ? (
              <div className="flex w-full items-center justify-center">
                {" "}
                No data
              </div>
            )
          : (
              <div className="h-full">
                <div
                  className={twMerge(
                    `h-[calc(45%-42px)]  custom-justify w-full ${
                      !imgSolutions || imgSolutions?.length === 0
                        ? "flex flex-col justify-center"
                        : ""
                    }`,
                    questionTopicClassName
                  )}
                >
                  {imgSolutions?.length && imgSolutions?.length > 0
                    ? (
                        (() => {
                          const images = new Map<number, string>();
                          imgSolutions.forEach((img, index) => {
                            images.set(index + 1, img);
                          });
                          return (
                            <ImTexRender
                              content={description}
                              images={images}
                              previewImage={false}
                            />
                          );
                        })()
                      )
                    : (
                        <ImTexRender
                          content={description}
                          images={new Map()}
                          previewImage={false}
                        />
                      )}
                </div>
              </div>
            )}
      </Modal>
    </div>
  );
};

export { ViewHistoryAnswer };
