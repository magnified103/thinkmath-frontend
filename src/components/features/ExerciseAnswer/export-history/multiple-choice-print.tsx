"use client";

import type { ViewAnswerPrintProps } from "@/components/features/ExerciseAnswer/export-history/view-answer-print";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { ImTexRender } from "@/components/basics";
import { ViewAnswerPrint } from "@/components/features/ExerciseAnswer/export-history/view-answer-print";

type MultipleChoicePrintProps = {
  myAnswer: string;
  rightAnswer: string;
  choices?: {
    id: string;
    choice: string;
    image: Nullable<string>;
  }[];
  showKey: boolean;
  order: number;
} & ViewAnswerPrintProps;

const MultipleChoicePrint = ({
  myAnswer,
  rightAnswer,
  order,
  choices,
  showKey,
  ...props
}: MultipleChoicePrintProps) => {
  const answerLabels = ["A", "B", "C", "D"];

  return (
    <div className="relative h-screen w-full py-5">
      <ViewAnswerPrint
        currentQuestion={order.toString()}
        questionContent={props.questionContent as string}
        answerContent={
          <div className="mt-2 grid h-full grid-cols-2 gap-5">
            {choices?.map((choice, index) => {
              const isMyAnswer = choice.id === myAnswer ? "text-amberGold" : "";
              const isRightAnswer =
                choice.id === rightAnswer && showKey
                  ? "border-4 border-green-500"
                  : "";
              const isFalseAnswer =
                choice.id === myAnswer && showKey && choice.id !== rightAnswer
                  ? "border-4 border-red-500"
                  : "";
              return (
                <div
                  key={choice.id}
                  className={twMerge(
                    `relative flex h-full items-center justify-center overflow-hidden rounded-3xl p-3 border-[1.5px] border-black/50 ${isMyAnswer} ${isRightAnswer}  ${isFalseAnswer}`
                  )}
                >
                  <div
                    className={`relative flex size-full flex-col items-center ${
                      choice.image ? "overflow-y-auto" : "justify-center"
                    }`}
                  >
                    {choice.choice !== "{{{}}}" && (
                      <ImTexRender
                        content={choice.choice as string}
                        images={new Map()}
                      />
                    )}
                    {!!choice.image && (
                      <div className="relative my-4 size-4/5">
                        <Image
                          src={choice.image}
                          alt="abc"
                          fill
                          className="object-contain"
                        />
                      </div>
                    )}
                  </div>
                  <div
                    className={twMerge(
                      `absolute left-0 top-0 rounded-br-2xl rounded-tl-3xl bg-lightBlue px-2 py-1 text-center font-bold text-white`,
                      isMyAnswer
                    )}
                  >
                    {answerLabels[index]}
                  </div>
                </div>
              );
            })}
          </div>
        }
        {...props}
      />
    </div>
  );
};

export { MultipleChoicePrint };
