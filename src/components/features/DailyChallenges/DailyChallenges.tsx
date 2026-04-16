"use client";
import type { QuestionData, QuestionMetadata, QuestionType } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { dailyChallenge } from "@/actions/server/daily";
import {
  getCountQuestions,
  getQuestions,
  startProblem,
  submitProblem,
  submitTest,
} from "@/actions/server/problem";
import { mascot } from "@/assets/icons/svgMascot";
import background from "@/assets/images/lesson//background.png";
import { Modal } from "@/components";
import {
  LoadingContainer,
  QChooseAnswer,
  QFillAnswer,
  QUploadAnswer,
} from "@/components/basics";
import { APP_ROUTERS, QUESTION_TYPE, SEVER_ACTION_KIND } from "@/constants";
import { ModalNotifyTimeOut } from "../Exercise/ModalNotifyTimeOut";
import { HeaderDailyChallenge } from "./HeaderDailyChallenge";
import { ModalConfirmSubmit } from "./ModalConfirmSubmit";

const ACTION_BUTTON = {
  BACK: "Back",
  NEXT: "Next",
};

const DailyChallenges = () => {
  const router = useRouter();
  const [isOpenModalSubmit, setIsOpenModalSubmit] = useState<boolean>(false);
  const [submissionId, setSubmissionId] = useState<string>("");
  const [problemSetId, setProblemSetId] = useState<string>("");
  const [totalQuestion, setTotalQuestion] = useState<number>(5);
  const [duration, setDuration] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [messageNotify, setMessageNotify] = useState<string>("");
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [isOpenModalNoChallenge, setIsOpenModalNoChallenge] =
    useState<boolean>(false);
  const [imageQuestions, setImageQuestions] = useState<QuestionMetadata[]>([]);
  const [orderQuestion, setOrderQuestion] = useState(1);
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
    answerId: string;
    answerContent: string;
  }>({
    questionText: "",
    questionId: "",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answerId: "",
    answerContent: "",
  });

  const [answer, setAnswer] = useState<{
    id: string;
    answer: string;
  }>({
    id: "",
    answer: "",
  });

  const saveQuestionAndAnswer = useCallback((data: QuestionData) => {
    if ("question" in data) {
      const curQuestion = {
        questionText: data?.question?.questionText ?? "",
        questionId: data?.question?.id ?? "",
        type: data?.question?.type ?? QUESTION_TYPE.FILL_BLANK,
        answerId: data?.answer?.id ?? "",
        answerContent: data?.answer?.answer ?? "",
      };

      const curAnswer = {
        id:
          (question.type === QUESTION_TYPE.MULTIPLE_CHOICE
            ? data?.answer?.id
            : data?.answer?.answer) ?? "",
        answer: data?.answer?.answer ?? "",
      };

      const newChoices = Array.isArray(data?.choices)
        ? data.choices.map(({ id, choice, image }) => ({
            id: id ?? "",
            choice,
            image,
          }))
        : [];

      setChoices(newChoices);
      setAnswer(curAnswer);
      setQuestion(curQuestion);
    }
  }, [question.type]);

  const handlePrepareStart = useCallback(async () => {
    setLoading(true);
    //   Call Daily
    const resDaily = await dailyChallenge({
      page: 0,
      size: 1,
    });

    if (
      !resDaily.data ||
      !resDaily.data.content ||
      resDaily.data.content.length === 0
    ) {
      setIsOpenModalNoChallenge(true);
      setLoading(false);
      return;
    }

    setDuration(resDaily.data.content[0].duration);
    //   Call Start
    const resStart = await startProblem({
      problemSetId: resDaily.data.content[0].problemSet.id,
      assignmentId: resDaily.data.content[0].assignment.id,
    });
    setProblemSetId(resDaily.data.content[0].problemSet.id);
    if (
      resStart.data &&
      "submissionId" in resStart.data &&
      "Duration" in resStart.data
    ) {
      setDuration(resStart.data.Duration ?? 1);
      setSubmissionId(resStart.data.submissionId ?? "");
    } else if (
      resStart.data &&
      "message" in resStart.data &&
      "status" in resStart.data
    ) {
      setMessageNotify(resStart.data.message);
      if (resStart.data.status === "error") {
        setIsOpenModal(true);
      }
    }
    //   Call count question
    const resCountQuestions = await getCountQuestions({
      problemSetId: resDaily.data.content[0].problemSet.id,
    });

    setTotalQuestion(resCountQuestions.data ?? 1);
    // Call question
    if (resStart.data && "submissionId" in resStart.data) {
      const resQuestions = await getQuestions({
        submissionId: resStart.data?.submissionId ?? "",
        problemSetId: resDaily.data.content[0].problemSet.id,
        order: orderQuestion,
      });

      if (resQuestions.data) {
        saveQuestionAndAnswer(resQuestions.data);
        setImageQuestions((resQuestions.data as any).question.questionMetadata);
      } else {
        setIsOpenModalNoChallenge(true);
      }
    }
    setLoading(false);
  }, [orderQuestion, saveQuestionAndAnswer]);

  const handleBackFromNoChallenge = () => {
    setIsOpenModalNoChallenge(false);
    router.back();
  };

  useEffect(() => {
    handlePrepareStart();
  }, [handlePrepareStart]);

  const handleNextBackQuestion = async (isAction: string) => {
    setLoading(true);

    await submitProblem({
      questionId: question.questionId,
      submissionId,
      answer: answer.answer,
    });

    const newOrder =
      isAction === ACTION_BUTTON.BACK ? orderQuestion - 1 : orderQuestion + 1;
    setOrderQuestion(newOrder);

    const resQuestions = await getQuestions({
      submissionId,
      problemSetId,
      order: newOrder,
    });

    if (resQuestions.data) {
      saveQuestionAndAnswer(resQuestions.data);
      setImageQuestions((resQuestions.data as any).question.questionMetadata);
    }
    setLoading(false);
  };

  const questionRef = useRef(question);

  useEffect(() => {
    questionRef.current = question;
  }, [question]);

  const submitTheTest = async () => {
    const currentQuestion = questionRef.current;
    if (submissionId && currentQuestion.questionId) {
      await submitProblem({
        questionId: question.questionId,
        submissionId,
        answer: answer.answer,
      });
      const res = await submitTest(submissionId);
      if (res.kind === SEVER_ACTION_KIND.OK) {
        router.push(
          `${APP_ROUTERS.POINT_DAILY_CHALLENGES}?score=${res.data?.score}&submissionId=${submissionId}`
        );
      }
    }
  };

  const handleCloseModalSubmit = () => {
    setIsOpenModalSubmit(false);
  };

  const time = useMemo(() => {
    return {
      targetTime: new Date().getTime() + duration * 1000 - 1000,
      toTime: new Date().getTime() + 45 * 3600 * 1000,
    };
  }, [duration]);

  return (
    <LoadingContainer loading={loading} className="w-full">
      <div className="relative">
        <HeaderDailyChallenge
          countQuestion={totalQuestion}
          currentQuestion={orderQuestion}
          onBack={() => {}}
          onSubmit={() => {
            setIsOpenModalSubmit(true);
          }}
        />
        <div className="relative">
          <Image
            src={background}
            alt="Background"
            priority
            className="w-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900 opacity-90"></div>
        </div>

        <div className="absolute top-28 flex w-full justify-evenly pt-6">
          <div className="w-4/5">
            {question.type === QUESTION_TYPE.FILL_BLANK && (
              <QFillAnswer
                time={time}
                imageMascot={
                  <Image
                    src={mascot.INVENTED}
                    alt="question"
                    priority
                    className="absolute right-20 w-3/5 -translate-y-1/2"
                  />
                }
                imageQuestions={imageQuestions}
                questionClassName="w-full"
                questionTopicClassName="h-[calc(70%-42px)]"
                setValue={setAnswer}
                order={orderQuestion}
                curValue={answer.answer}
                onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                questionContent={question.questionText}
                onCompleteTime={submitTheTest}
                totalQuestion={totalQuestion}
              />
            )}

            {question.type === QUESTION_TYPE.MULTIPLE_CHOICE && (
              <QChooseAnswer
                time={time}
                imageMascot={
                  <Image
                    src={mascot.INVENTED}
                    alt="question"
                    priority
                    className="absolute right-20 w-3/5 -translate-y-1/2"
                  />
                }
                imageQuestions={imageQuestions}
                questionClassName="w-full"
                choices={choices}
                setValue={setAnswer}
                order={orderQuestion}
                curValue={answer.answer}
                onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                questionContent={question.questionText}
                onCompleteTime={submitTheTest}
                totalQuestion={totalQuestion}
              />
            )}
            {question.type === QUESTION_TYPE.FILE_UPLOAD && (
              <QUploadAnswer
                time={time}
                imageMascot={
                  <Image
                    src={mascot.INVENTED}
                    alt="question"
                    priority
                    className="absolute right-20 w-3/5 -translate-y-1/2"
                  />
                }
                order={orderQuestion}
                onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                questionContent={question.questionText}
                onCompleteTime={submitTheTest}
                totalQuestion={totalQuestion}
              />
            )}
          </div>
        </div>
        <ModalConfirmSubmit
          isOpen={isOpenModalSubmit}
          closeModal={handleCloseModalSubmit}
          onSubmit={submitTheTest}
        />
        <ModalNotifyTimeOut isOpen={isOpenModal} title={messageNotify} />
        <Modal
          isOpen={isOpenModalNoChallenge}
          onClose={handleBackFromNoChallenge}
          title="No Daily Challenge"
        >
          <p className="mb-6 text-gray-700">
            There are no daily challenges available right now. Please try again
            later.
          </p>
          <div className="flex justify-end">
            <button
              type="button"
              className="rounded-xl bg-amberGold px-6 py-2 text-white hover:bg-limeGreen"
              onClick={handleBackFromNoChallenge}
            >
              OK
            </button>
          </div>
        </Modal>
      </div>
    </LoadingContainer>
  );
};

export { DailyChallenges };
