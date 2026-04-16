"use client";

import type { ViewHistoryAnswerProps } from "./ViewHistoryAnswer";
import React from "react";
import { twMerge } from "tailwind-merge";
import { HighlightedInputs } from "./HighlightedInputs";
import { ViewHistoryAnswer } from "./ViewHistoryAnswer";

type FillInBlankResultProps = {
  myAnswer: string;
  rightAnswer: string;
  questionClassName?: string;
  order: number;
} & ViewHistoryAnswerProps;

const FillInBlankResult = ({
  myAnswer,
  rightAnswer,
  questionClassName,
  order,
  ...props
}: FillInBlankResultProps) => {
  return (
    <div className="relative">
      <div className={twMerge("m-auto w-3/4 pt-6", questionClassName)}>
        <ViewHistoryAnswer
          currentQuestion={order.toString()}
          questionContent={
            <div className="px-3 text-center text-xl font-bold">
              {props.questionContent}
            </div>
          }
          description={props.description}
          checkResize={(props.questionContent?.toString().length ?? 0) <= 60}
          answerClassName="pt-10 flex items-center justify-center w-full"
          answerContent={
            <HighlightedInputs myAnswer={myAnswer} rightAnswer={rightAnswer} />
          }
          {...props}
        >
        </ViewHistoryAnswer>
      </div>
    </div>
  );
};

export { FillInBlankResult };
