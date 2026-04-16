"use client";

import type { AnswerDetailOfQuestion } from "@/actions/server/questions/getAnswerOfQuestion";
import type { QuestionMetadata, QuestionType } from "@/types";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getQuestionResults } from "@/actions/server/attempt-problem-set-submit";
import {
  getCountQuestions,
  getPermissionProblem,
} from "@/actions/server/problem";
import { getAnswerOfQuestion } from "@/actions/server/questions";
import { mascot } from "@/assets/icons/svgMascot";
import background from "@/assets/images/lesson//background.png";
import { LoadingContainer } from "@/components/basics";
import { ACTION_BUTTON } from "@/components/features/Exercise/constants";
import { QUESTION_TYPE } from "@/constants";
import { QuestionList } from "../Exercise/QuestionList";
import { FillInBlankResult } from "./FillInBlankResult";
import { MultipleChoiceResult } from "./MultipleChoiceResult";

const ExerciseAnswer = () => {
  const searchParam = useSearchParams();
  const router = useRouter();
  const submissionId = searchParam?.get("submissionId") ?? "";
  const problemSetId = searchParam?.get("problemSetId") ?? "";
  const assignmentId = searchParam?.get("assignmentId") ?? "";
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [order, setOrder] = useState<number>(1);
  const [totalQuestion, setTotalQuestion] = useState<number>(1);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [imageQuestions, setImageQuestions] = useState<{
    questionMetadata: QuestionMetadata[];
    solutionMetadata: QuestionMetadata[];
  }>();
  const [rightAnswer, setRightAnswer] = useState<string>("");
  const [isAllowToViewDetail, setIsAllowToViewDetail] =
    useState<boolean>(false);
  const [choices, setChoices] = useState<
    {
      id: string;
      choice: string;
      image: Nullable<string>;
    }[]
  >([]);
  const [question, setQuestion] = useState<{
    questionText: string;
    questionId: string;
    type: QuestionType;
    description: string;
    answerContent: string;
  }>({
    questionText: "",
    questionId: "",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    description: "",
    answerContent: "",
  });

  const handleSetQuestionData = useCallback((data: AnswerDetailOfQuestion) => {
    const curQuestion = {
      questionText: data?.question?.questionText ?? "",
      questionId: data?.question?.id ?? "",
      type: (data?.question?.type as QuestionType) ?? QUESTION_TYPE.FILL_BLANK,
      answerContent: data?.answer ?? "",
      description: data?.question?.description ?? "",
    };
    if (data?.question?.type === QUESTION_TYPE.FILL_BLANK) {
      setRightAnswer(data?.question.questionChoices?.[0].choice ?? "");
    } else if (data?.question?.type === QUESTION_TYPE.MULTIPLE_CHOICE) {
      const correctItem = data.question.questionChoices.find(
        item => item.isCorrect
      );
      setRightAnswer(correctItem?.id ?? "");
    }
    setQuestion(curQuestion);
    const listChoices = Array.isArray(data?.question.questionChoices)
      ? data?.question.questionChoices.map(({ id, choice, image }) => ({
        id: id ?? "",
        choice,
        image: image ?? "",
      }))
      : [];

    setChoices(listChoices);
    const imgQuestion = {
      questionMetadata: data.question.questionMetadata,
      solutionMetadata: data.question.solutionMetadata,
    };
    setImageQuestions(imgQuestion);
  }, []);

  const getResultAnswerOfQuestion = useCallback(async () => {
    setIsLoading(true);
    const resPermissionExercise = await getPermissionProblem(
      assignmentId,
      problemSetId
    );
    setIsAllowToViewDetail(
      resPermissionExercise?.data?.allowToViewDetail ?? false
    );

    setIsAllowToViewDetail(true);
    const resCountQuestions = await getCountQuestions({
      problemSetId,
    });

    setTotalQuestion(resCountQuestions.data ?? 0);

    const res = await getAnswerOfQuestion(submissionId, order);
    if (res.data) {
      handleSetQuestionData(res.data);
      const questionList: number[] = resCountQuestions.data
        ? Array.from({ length: resCountQuestions.data }, () => 0)
        : [];
      // Set initial zeros first
      setAnsweredQuestions(questionList);

      // Fetch results and update the list once we have data
      getQuestionResults(submissionId)
        .then((res) => {
          const questionResults =
            res.data ?? ({ rightQuestionsList: [] } as any);
          // Create a new array to avoid mutating the original reference
          const updated = questionList.slice();
          (questionResults.rightQuestionsList || []).forEach((item: any) => {
            const idx = Number(item) - 1;
            if (idx >= 0 && idx < updated.length) {
              updated[idx] = 1;
            }
          });
          setAnsweredQuestions(updated);
        })
        .catch(() => {
          // keep initial zeros on error
        });
    }
    setIsLoading(false);
  }, [assignmentId, problemSetId, submissionId, order, handleSetQuestionData]);

  useEffect(() => {
    getResultAnswerOfQuestion();
  }, [getResultAnswerOfQuestion]);

  const handleSelectQuestion = async (newOrder: number) => {
    setIsLoading(true);
    setOrder(newOrder);
    const res = await getAnswerOfQuestion(submissionId, newOrder);
    if (res.data) {
      handleSetQuestionData(res.data);
    }
    setIsLoading(false);
  };

  const handleNextBackQuestion = async (isAction: string) => {
    setIsLoading(true);

    const newOrder = isAction === ACTION_BUTTON.BACK ? order - 1 : order + 1;
    setOrder(newOrder);

    const res = await getAnswerOfQuestion(submissionId, newOrder);
    if (res.data) {
      handleSetQuestionData(res.data);
    }
    setIsLoading(false);
  };

  return (
    <LoadingContainer loading={isLoading} className="fixed w-full">
      <div className="relative h-[136%]">
        <div className="absolute w-full">
          <Image
            src={background}
            alt="Background"
            priority
            className="h-screen w-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900 opacity-90"></div>
        </div>

        <div className="flex w-full justify-between px-20">
          <div className="w-full">
            {question.type === QUESTION_TYPE.FILL_BLANK && (
              <FillInBlankResult
                description={question.description}
                title="Exercise"
                imageMascot={
                  <Image
                    src={mascot.INVENTED}
                    alt="question"
                    priority
                    className="absolute right-20 w-3/5 -translate-y-1/2"
                  />
                }
                listImgs={imageQuestions}
                questionClassName="w-full"
                questionTopicClassName="h-[calc(70%-42px)]"
                order={order}
                myAnswer={question.answerContent}
                rightAnswer={rightAnswer}
                onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                questionContent={question.questionText}
                totalQuestion={totalQuestion}
                isAllowToViewDetail={isAllowToViewDetail}
              />
            )}

            {question.type === QUESTION_TYPE.MULTIPLE_CHOICE && (
              <MultipleChoiceResult
                description={question.description}
                title="Exercise"
                imageMascot={
                  <Image
                    src={mascot.INVENTED}
                    alt="question"
                    priority
                    className="absolute right-20 w-3/5 -translate-y-1/2"
                  />
                }
                listImgs={imageQuestions}
                questionClassName="w-full"
                choices={choices}
                myAnswer={question.answerContent}
                rightAnswer={rightAnswer}
                order={order}
                onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                questionContent={question.questionText}
                totalQuestion={totalQuestion}
                isAllowToViewDetail={isAllowToViewDetail}
              />
            )}
          </div>
          <div className="relative flex w-1/5 min-w-[320px] flex-col items-center gap-6 pt-6 max-[1180px]:min-w-60">
            <QuestionList
              answeredQuestions={answeredQuestions}
              totalQuestion={totalQuestion ?? 0}
              curQuestion={order}
              onSelect={handleSelectQuestion}
              listQuestionDone={Array.from(
                { length: totalQuestion },
                (_, i) => i + 1
              )}
            />

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/exercise/history/export?submissionId=${submissionId}`
                )}
              className="w-40 gap-1 rounded-2xl bg-amberGold py-3 text-center font-bold hover:text-white"
            >
              <span>Export Submission</span>
            </button>

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/exercise/history/export?submissionId=${submissionId}&showKey=true`
                )}
              className="w-40 gap-1 rounded-2xl bg-amberGold py-3 text-center font-bold hover:text-white"
            >
              <span>Export Submission (+ Key)</span>
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="flex items-center gap-1 rounded-2xl bg-amberGold px-5 py-3 font-bold hover:text-white"
            >
              <span>Back</span>
            </button>
          </div>
        </div>
      </div>
    </LoadingContainer>
  );
};

export { ExerciseAnswer };
