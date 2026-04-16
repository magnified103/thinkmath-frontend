"use client";
import type { ReactNode } from "react";
import type { QuestionMetadata } from "@/types";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import { socialNetwork } from "@/assets/icons/socialNetwork";
import question from "@/assets/images/lesson/question.png";
import { FlipCountDown, ImTexRender } from "@/components/basics";

export type QuestionProps = {
  imageMascot?: ReactNode;
  title?: string;
  time?: {
    targetTime: number;
    toTime: number;
  };
  questionTopicClassName?: string;
  answerClassName?: string;
  questionContent?: ReactNode;
  answerContent?: ReactNode;
  currentQuestion?: string;
  onPreviewImage?: (src: string) => void;
  onNext?: () => void;
  onBack?: () => void;
  imageQuestions?: QuestionMetadata[];
  onCompleteTime?: () => void;
  hasFlag?: boolean;
  totalQuestion?: number;
  checkResize?: boolean;
  isFillInBlank?: boolean;
};

const Question = ({
  imageMascot,
  questionTopicClassName,
  answerClassName,
  time,
  imageQuestions,
  isFillInBlank = false,
  questionContent,
  answerContent,
  title = "Daily Challenge",
  currentQuestion,
  onNext,
  onBack,
  onCompleteTime,
  onPreviewImage,
  hasFlag = false,
  totalQuestion,
  checkResize = false,
}: QuestionProps) => {
  const intl = useIntl();
  const countFlag = 5;

  const images = new Map<number, string>();

  if (imageQuestions) {
    imageQuestions.forEach((question) => {
      images.set(question.orderIndex, question.dataLink);
    });
  }

  //   return (
  //     <Modal
  //       show={!!preview}
  //       size="5xl"
  //       popup
  //       onClose={() => setPreview(null)}
  //       className="!z-[9999]"
  //     >
  //       <div className="relative h-screen w-full">
  //         <Image
  //           src={preview ?? ""}
  //           alt="question"
  //           fill
  //           quality={100}
  //           className="rounded-lg object-contain"
  //         />
  //       </div>
  //     </Modal>
  //   );
  // };
  return (
    <>
      <div className="relative">
        <Image
          src={question}
          alt="question"
          priority
          className="h-[95vh] w-full"
        />
        <div className="absolute left-1/2 top-0 mt-10 h-[calc(100vh-130px)] w-full -translate-x-1/2">
          <div className="ml-20 flex h-[95vh] flex-col items-center">
            <div className="text-4xl font-bold text-deepSkyBlue">{title}</div>
            <div className="mb-2 flex w-full items-center justify-between px-20">
              <div className="relative flex w-1/3 justify-end">
                {imageMascot}
              </div>
              <div className="w-1/3">
                <span className="m-auto block w-fit whitespace-nowrap rounded-2xl bg-freshGreen px-3 py-1 text-white">
                  {intl.formatMessage({ id: "lesson.text.question" })}
                  {currentQuestion}
                </span>
                <div className="mx-auto mb-3 xl:hidden">
                  {time && (
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-semibold">
                        {intl.formatMessage({ id: "lesson.text.time_to_test" })}
                      </span>
                      <FlipCountDown
                        countdownTarget={time.targetTime}
                        to={time.targetTime}
                        showLabels={false}
                        onComplete={onCompleteTime}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="mx-auto mb-3 max-xl:hidden">
                {time && (
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-semibold">
                      {intl.formatMessage({ id: "lesson.text.time_to_test" })}
                    </span>
                    <FlipCountDown
                      countdownTarget={time.targetTime}
                      to={time.targetTime}
                      showLabels={false}
                      onComplete={onCompleteTime}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="z-10 mx-1 flex h-[calc(100%-260px)] w-[78%]  select-none flex-col items-center justify-center rounded-3xl border-2 border-black bg-white px-3 pt-2 lg:right-10 2xl:left-16">
              <div
                className={twMerge(
                  "w-full overflow-y-auto",
                  !checkResize ? "h-[calc(70%-42px)]" : "h-[calc(45%-42px)]",
                  questionTopicClassName
                )}
              >
                <ImTexRender
                  images={images || new Map()}
                  content={questionContent}
                />
              </div>

              <div
                className={twMerge(
                  " w-full select-none",
                  answerClassName,
                  !checkResize
                    ? `h-[calc(30%-42px)] ${isFillInBlank && "md:pt-0 pt-12"}`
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
                  <span>
                    {intl.formatMessage({ id: "common.button.back" })}
                  </span>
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
                  <span>
                    {intl.formatMessage({ id: "common.button.next" })}
                  </span>
                  <ChevronRightIcon className="size-5" strokeWidth={3.5} />
                </button>
              </div>
              {hasFlag && (
                <div className="absolute -bottom-12 flex w-full items-center justify-between">
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-2xl bg-[#F1EFEB] px-3 py-0.5"
                  >
                    <Image
                      src={socialNetwork.YOUTUBE}
                      width={30}
                      height={30}
                      alt="youtube"
                      className="cursor-pointer"
                    />
                    <span>
                      {intl.formatMessage({ id: "lesson.text.video_tutorial" })}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="relative right-6 rounded-2xl bg-amberGold px-4 py-1 text-lg font-semibold"
                  >
                    {intl.formatMessage({ id: "lesson.text.flag" })}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Question };
