"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { ImTexRender } from "@/components/basics";
import {
  ViewHistoryAnswer,
  type ViewHistoryAnswerProps,
} from "./ViewHistoryAnswer";

type MultipleChoiceResultProps = {
  myAnswer: string;
  rightAnswer: string;
  questionClassName?: string;
  choices?: {
    id: string;
    choice: string;
    image: Nullable<string>;
  }[];
  order: number;
} & ViewHistoryAnswerProps;

const MultipleChoiceResult = ({
  myAnswer,
  rightAnswer,
  questionClassName,
  order,
  choices,
  ...props
}: MultipleChoiceResultProps) => {
  const [checkResize, setCheckResize] = useState<boolean>(false);
  const answerLabels = ["A", "B", "C", "D"];

  useEffect(() => {
    // find max length of choice
    const maxLength = choices?.reduce((max, choice) => {
      return Math.max(max, choice.choice!.length);
    }, 0);

    if (maxLength && maxLength >= 25) {
      setCheckResize(true);
    } else {
      const checkImage = choices?.find((choice) => {
        return choice.image;
      });

      if (checkImage) {
        setCheckResize(true);
      } else {
        setCheckResize(false);
      }
    }
  }, [choices]);

  return (
    <div className="relative">
      <div className={twMerge("m-auto w-3/4 pt-6", questionClassName)}>
        <ViewHistoryAnswer
          currentQuestion={order.toString()}
          questionContent={props.questionContent as string}
          checkResize={checkResize}
          description={props.description}
          answerContent={
            <div className="mt-2 grid h-full grid-cols-2 gap-5">
              {choices?.map((choice, index) => {
                const isMyAnswer = choice.id === myAnswer ? "bg-amberGold" : "";
                const isRightAnswer =
                  choice.id === rightAnswer ? "border-4 border-green-500" : "";
                const isFalseAnswer =
                  choice.id === myAnswer && choice.id !== rightAnswer
                    ? "border-4 border-red-500"
                    : "";
                return (
                  <div
                    key={choice.id}
                    className={twMerge(
                      `relative flex h-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl px-3 border-[1.5px] border-black/50 hover:opacity-75 ${isMyAnswer} ${isRightAnswer}  ${isFalseAnswer}`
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
                        `absolute left-0 top-0 rounded-br-2xl rounded-tl-3xl bg-lightBlue px-2 py-1 text-center font-bold text-white`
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
    </div>
  );
};

export { MultipleChoiceResult };
