"use client";
import type { QuestionProps } from "./Question";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { ImTexRender } from "./ImTexRender";
import { QModal } from "./QModal";
import { Question } from "./Question";

type QChooseAnswerProps = {
  curValue: string;
  setValue: (
    value: React.SetStateAction<{
      id: string;
      answer: string;
    }>
  ) => void;
  order: number;
  questionClassName?: string;
  onPreviewImage?: (src: string) => void;
  choices?: {
    id: string;
    choice: string;
    image: Nullable<string>;
  }[];
} & QuestionProps;

const QChooseAnswer = ({
  curValue,
  setValue,
  choices,
  questionClassName,
  onPreviewImage,
  order,
  ...props
}: QChooseAnswerProps) => {
  const [curAnswer, setCurAnswer] = useState<string>(curValue);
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

  useEffect(() => {
    if (curValue) {
      setCurAnswer(curValue);
    }
  }, [curValue]);

  return (
    <div className="relative">
      <div className="fixed right-0 top-1/2 -translate-y-1/2 p-4">
        <QModal />
      </div>
      <div className={twMerge("m-auto w-3/4 pt-6", questionClassName)}>
        <Question
          checkResize={checkResize}
          currentQuestion={order.toString()}
          questionContent={props.questionContent as string}
          onPreviewImage={onPreviewImage}
          answerContent={
            <div className="mt-2 grid h-full grid-cols-2 gap-5">
              {choices?.map((choice, index) => {
                return (
                  <div
                    key={choice.id}
                    className={twMerge(
                      `relative flex h-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl px-3 border-[1.5px] border-black/50 hover:opacity-75 ${
                        curAnswer === choice.id ? "bg-amberGold" : ""
                      }`
                    )}
                    onClick={() => {
                      setCurAnswer(choice.id);
                      setValue({
                        id: choice.id,
                        answer: choice.id,
                      });
                    }}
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
                        `absolute left-0 top-0 rounded-br-2xl rounded-tl-3xl bg-lightBlue px-2 py-1 text-center font-bold text-white ${
                          choice.id === curAnswer ? "bg-freshGreen" : ""
                        }`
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

export { QChooseAnswer };
