"use client";
import type { QuestionProps } from "./Question";
import React from "react";
import UploadFile from "../Upload/UploadFile";
import { QModal } from "./QModal";
import { Question } from "./Question";

type QUploadAnswerProps = {
  order: number;
  questionClassName?: string;
  onPreviewImage?: (src: string) => void;
} & QuestionProps;

const QUploadAnswer = ({
  order,
  questionClassName,
  onPreviewImage,
  ...props
}: QUploadAnswerProps) => {
  return (
    <div>
      <div className="relative">
        <div className="fixed right-3 top-1/2 -translate-y-1/2">
          <QModal />
        </div>
        <div className="m-auto max-w-4xl pt-6">
          <Question
            currentQuestion={order.toString()}
            questionContent={
              <div className="px-3 text-center text-xl font-bold">
                {props.questionContent}
              </div>
            }
            onPreviewImage={onPreviewImage}
            answerClassName="pt-2"
            answerContent={<UploadFile />}
            {...props}
          >
          </Question>
        </div>
      </div>
    </div>
  );
};

export { QUploadAnswer };
