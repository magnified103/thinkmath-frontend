"use client";

import type {
  ViewAnswerPrintProps
} from "@/components/features/ExerciseAnswer/export-history/view-answer-print";
import React from "react";
import { twMerge } from "tailwind-merge";
import {
  ViewAnswerPrint
} from "@/components/features/ExerciseAnswer/export-history/view-answer-print";
import { HighlightedInputs } from "@/components/features/ExerciseAnswer/HighlightedInputs";

type FillInBlankResultProps = {
  myAnswer: string;
  rightAnswer: string;
  questionClassName?: string;
  order: number;
  showKey: boolean;
} & ViewAnswerPrintProps;

const FillInBlankPrint = ({
  myAnswer,
  rightAnswer,
  questionClassName,
  order,
  showKey,
  ...props
}: FillInBlankResultProps) => {
  return (
    <div className="relative h-screen w-full py-5">
      <div className={twMerge("m-auto h-full w-3/4", questionClassName)}>
        <ViewAnswerPrint
          currentQuestion={order.toString()}
          questionContent={
            <div className="px-3 text-center text-xl font-bold">
              {props.questionContent}
            </div>
          }
          answerContent={
            <HighlightedInputs myAnswer={myAnswer} rightAnswer={rightAnswer} showKey={showKey} />
          }
          {...props}
        >
        </ViewAnswerPrint>
      </div>
    </div>
  );
};

export { FillInBlankPrint };
