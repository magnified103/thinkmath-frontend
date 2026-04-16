import React from "react";
import { useIntl } from "react-intl";

import { twMerge } from "tailwind-merge";

type QuestionListProps = {
  totalQuestion: number;
  curQuestion: number;
  onSelect: (order: number) => void;
  listQuestionDone: number[];
  answeredQuestions?: number[];
};

function QuestionList({
  totalQuestion,
  curQuestion,
  onSelect,
  listQuestionDone,
  answeredQuestions,
}: QuestionListProps) {
  const intl = useIntl();
  const questions = Array.from(
    { length: totalQuestion },
    (_, index) =>
      `${intl.formatMessage({ id: "lesson.text.sentence" })}${String(
        index + 1
      ).padStart(2, "0")}`
  );
  console.log(answeredQuestions);

  return (
    <div className="max-h-80 min-h-28 rounded-3xl bg-[#EBF5FE] p-4">
      <div className="grid max-h-full grid-cols-3 gap-4 overflow-y-auto p-4 pr-3 max-[1180px]:grid-cols-2">
        {questions.map((question, index) => {
          return (
            <button
              type="button"
              className="flex"
              key={question}
              onClick={() => onSelect(index + 1)}
            >
              <div
                className={twMerge(
                  "shadow-lg rounded-lg text-xs text-center font-semibold hover:opacity-85 cursor-pointer h-8 w-16 min-w-16 leading-8",
                  listQuestionDone.includes(index + 1)
                    ? "bg-freshGreen text-white"
                    : "bg-white",
                  curQuestion === index + 1 && "bg-amberGold text-black",
                  answeredQuestions && answeredQuestions.length > 0
                    ? answeredQuestions[index]
                      ? "border-4 border-emerald-500"
                      : "border-2 border-red-500"
                    : ""
                )}
              >
                {question}
              </div>
              {/* TODO: SONNHH logic flag */}
              {/* {index === 2 && (
                <Image
                  src={Flag}
                  alt="question"
                  priority
                  width={18}
                  className="relative -left-0.5 -top-1"
                />
              )} */}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { QuestionList };
