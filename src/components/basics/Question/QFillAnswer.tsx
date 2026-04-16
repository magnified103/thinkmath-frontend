"use client";
import type { QuestionProps } from "./Question";
import React from "react";
import { twMerge } from "tailwind-merge";
import { AnswerContentFill } from "../View/AnswerContentFill";
import { QModal } from "./QModal";
import { Question } from "./Question";

type QFillAnswerProps = {
  curValue: string;
  setValue: (
    value: React.SetStateAction<{
      id: string;
      answer: string;
    }>
  ) => void;
  questionClassName?: string;
  onPreviewImage?: (src: string) => void;
  order: number;
} & QuestionProps;

const QFillAnswer = ({
  curValue,
  setValue,
  questionClassName,
  onPreviewImage,
  order,
  ...props
}: QFillAnswerProps) => {
  return (
    <div>
      <div className="relative">
        <div className="fixed right-0 top-1/2 -translate-y-1/2 p-4">
          <QModal />
        </div>
        <div className={twMerge("m-auto w-3/4 pt-6", questionClassName)}>
          <Question
            currentQuestion={order.toString()}
            questionContent={props.questionContent}
            onPreviewImage={onPreviewImage}
            answerClassName="pt-2 flex items-center justify-center w-full h-[calc(30%-34px)] overflow-y-auto"
            checkResize={(props.questionContent?.toString().length ?? 0) <= 60}
            isFillInBlank
            answerContent={
              <AnswerContentFill setValue={setValue} curValue={curValue} />
            }
            {...props}
          >
          </Question>
        </div>
      </div>
    </div>
  );
};

export { QFillAnswer };
