/* eslint-disable tailwindcss/migration-from-tailwind-2 */
"use client";
import type {
  QuestionDataExercise,
  QuestionMetadata,
  QuestionType,
} from "@/types";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";
import { useIntl } from "react-intl";

import {
  getCountQuestions,
  getDoneQuestion,
  getQuestions,
  startProblem,
  submitProblem,
  submitTest,
} from "@/actions/server/problem";

import { mascot } from "@/assets/icons/svgMascot";

import background from "@/assets/images/lesson//background.png";
import {
  LoadingContainer,
  Modal,
  QChooseAnswer,
  QFillAnswer,
  QUploadAnswer,
  ToastProvider,
} from "@/components/basics";
import { TabFocusAlert } from "@/components/features/Exercise/TabFocusAlert";
import {
  APP_ROUTERS,
  includeContest,
  QUESTION_TYPE,
  SEVER_ACTION_KIND,
} from "@/constants";
import { ModalConfirmSubmit } from "../DailyChallenges/ModalConfirmSubmit";
import { ACTION_BUTTON } from "./constants";
import { ModalNotifyTimeOut } from "./ModalNotifyTimeOut";
import { QuestionList } from "./QuestionList";

const Exercise = () => {
  // Initialization refs
  const hasStarted = useRef(false);
  const fullscreen = useRef<HTMLElement>(null);

  // Operation control refs
  const isInitializing = useRef(false);
  const isSubmittingAnswer = useRef(false);
  const isSubmittingTest = useRef(false);
  const hasSubmittedTest = useRef(false);
  const debounceTimeout = useRef<NodeJS.Timeout | undefined>(undefined);
  const abortController = useRef<AbortController>(new AbortController());

  // Current state refs for avoiding closure issues
  const questionRef = useRef({
    questionText: "",
    questionId: "",
    type: QUESTION_TYPE.MULTIPLE_CHOICE as QuestionType,
    answerId: "",
    answerContent: "",
  });

  const answerRef = useRef({
    id: "",
    answer: "",
  });

  const submissionIdRef = useRef("");

  // Hooks
  const searchParam = useSearchParams();
  const router = useRouter();
  const intl = useIntl();

  // URL params
  const problemSetId = searchParam?.get("problemSetId") ?? "";
  const assignmentId = searchParam?.get("assignmentId") ?? "";
  const contestId = searchParam?.get("contestId") ?? "";
  const revised = searchParam?.get("revised") ?? "";
  const classId = searchParam?.get("classId") ?? "";

  // State
  const [duration, setDuration] = useState(3);
  const [fullScreenCheck, setFullScreenCheck] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [listQuestionDone, setListQuestionDone] = useState<number[]>([]);
  const [messageNotify, setMessageNotify] = useState("");
  const [isOpenModalSubmit, setIsOpenModalSubmit] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [imageQuestions, setImageQuestions] = useState<QuestionMetadata[]>([]);
  const [totalQuestion, setTotalQuestion] = useState<number | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(true);
  const [orderQuestion, setOrderQuestion] = useState(1);
  const [choices, setChoices] = useState<
    {
      id: string;
      choice: string;
      image: Nullable<string>;
    }[]
  >([]);

  const [question, setQuestion] = useState({
    questionText: "",
    questionId: "",
    type: QUESTION_TYPE.MULTIPLE_CHOICE as QuestionType,
    answerId: "",
    answerContent: "",
  });

  const [answer, setAnswer] = useState({
    id: "",
    answer: "",
  });

  // Sync state with refs
  useEffect(() => {
    questionRef.current = question;
  }, [question]);

  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);

  useEffect(() => {
    submissionIdRef.current = submissionId;
  }, [submissionId]);

  // Debounce utility
  // eslint-disable-next-line ts/no-unsafe-function-type
  const debounce = useCallback((func: Function, delay: number) => {
    return (...args: any[]) => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      debounceTimeout.current = setTimeout(() => func(...args), delay);
    };
  }, []);

  // Abort previous requests
  const abortPreviousRequest = useCallback(() => {
    if (abortController.current) {
      abortController.current.abort();
    }
    abortController.current = new AbortController();
  }, []);

  // Get question info with error handling
  const getListQuestionInfo = useCallback(async (id?: string) => {
    try {
      const res = await getDoneQuestion(id ?? submissionIdRef.current);
      setListQuestionDone(res.data?.doneQuestionsList ?? []);
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error getting question info:", error);
      }
    }
  }, []);

  // Save question and answer data
  const saveQuestionAndAnswer = useCallback((data: QuestionDataExercise) => {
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
          (curQuestion.type === QUESTION_TYPE.MULTIPLE_CHOICE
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
  }, []);

  // Initialize exercise
  const handlePrepareStart = useCallback(async () => {
    if (hasStarted.current || isInitializing.current) {
      return;
    }

    hasStarted.current = true;
    isInitializing.current = true;
    setLoading(true);
    abortPreviousRequest();

    try {
      // Start problem
      const resStart = await startProblem({
        problemSetId,
        assignmentId,
      });

      if (
        resStart.data &&
        "submissionId" in resStart.data &&
        "Duration" in resStart.data
      ) {
        const newSubmissionId = resStart.data.submissionId ?? "";
        const newDuration = resStart.data.Duration ?? 1;

        setDuration(newDuration);
        setSubmissionId(newSubmissionId);
        await getListQuestionInfo(newSubmissionId);
      } else if (
        resStart.data &&
        "message" in resStart.data &&
        "status" in resStart.data
      ) {
        setMessageNotify(resStart.data.message);
        if (resStart.data.status === "error") {
          setIsOpenModal(true);
        }
        return;
      }

      // Get question count
      const resCountQuestions = await getCountQuestions({
        problemSetId,
      });

      setTotalQuestion(resCountQuestions.data ?? 0);

      // Get first question
      if (resStart.data && "submissionId" in resStart.data) {
        const resQuestions = await getQuestions({
          submissionId: resStart.data.submissionId,
          problemSetId,
          order: 1, // Use fixed value instead of state
        });

        if (resQuestions.data) {
          saveQuestionAndAnswer(resQuestions.data);
          setImageQuestions(
            (resQuestions.data as any).question.questionMetadata || []
          );
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error in handlePrepareStart:", error);
        setMessageNotify("Failed to initialize exercise");
        setIsOpenModal(true);
      }
    } finally {
      setLoading(false);
      isInitializing.current = false;
    }
  }, [
    problemSetId,
    assignmentId,
    getListQuestionInfo,
    saveQuestionAndAnswer,
    abortPreviousRequest,
  ]);

  const exitFullScreen = useCallback(() => {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(console.error);
    }
  }, []);

  // Submit current answer and navigate
  const submitAndNavigate = useCallback(
    async (newOrder: number) => {
      if (isSubmittingAnswer.current || loading) {
        return;
      }

      isSubmittingAnswer.current = true;
      setLoading(true);
      abortPreviousRequest();

      try {
        // Submit current answer
        if (questionRef.current.questionId && submissionIdRef.current) {
          try {
            await submitProblem({
              questionId: questionRef.current.questionId,
              submissionId: submissionIdRef.current,
              answer: answerRef.current.answer,
            });
          } catch (error: any) {
            console.log(error.message);
            if (error.message === "Submission is already completed") {
              exitFullScreen();
              setMessageNotify(error.message);
              setIsOpenModal(true);
              return;
            }
          }
        }

        setOrderQuestion(newOrder);

        // Get new question
        const resQuestions = await getQuestions({
          submissionId: submissionIdRef.current,
          problemSetId,
          order: newOrder,
        });

        if (resQuestions.data) {
          saveQuestionAndAnswer(resQuestions.data);
          setImageQuestions(
            (resQuestions.data as any).question.questionMetadata
          );
        }

        await getListQuestionInfo();
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error in submitAndNavigate:", error);
        }
      } finally {
        setLoading(false);
        isSubmittingAnswer.current = false;
      }
    },
    [
      loading,
      problemSetId,
      saveQuestionAndAnswer,
      getListQuestionInfo,
      abortPreviousRequest,
      exitFullScreen,
    ]
  );

  // Navigation handlers with debouncing
  const handleNextBackQuestion = useMemo(
    () =>
      debounce(async (isAction: string) => {
        const newOrder =
          isAction === ACTION_BUTTON.BACK
            ? orderQuestion - 1
            : orderQuestion + 1;
        await submitAndNavigate(newOrder);
      }, 300),
    [orderQuestion, submitAndNavigate, debounce]
  );

  const handleSelectQuestion = useMemo(
    () =>
      debounce(async (order: number) => {
        if (order === orderQuestion) {
          return;
        }
        await submitAndNavigate(order);
      }, 300),
    [orderQuestion, submitAndNavigate, debounce]
  );

  // Submit final test
  const submitTheTest = useCallback(async () => {
    const callId = Date.now();
    console.log(`submitTheTest called - ID: ${callId}`);

    if (isSubmittingTest.current || hasSubmittedTest.current) {
      console.log(
        `submitTheTest skipped - ID: ${callId}, isSubmittingTest: ${isSubmittingTest.current}, hasSubmitted: ${hasSubmittedTest.current}`
      );
      return;
    }

    isSubmittingTest.current = true;

    try {
      const currentQuestion = questionRef.current;
      const currentAnswer = answerRef.current;
      const currentSubmissionId = submissionIdRef.current;

      if (!currentSubmissionId) {
        console.error("No submission ID available");
        return;
      }

      // Submit final answer if there's a current question
      if (currentQuestion.questionId) {
        try {
          await submitProblem({
            questionId: questionRef.current.questionId,
            submissionId: submissionIdRef.current,
            answer: answerRef.current.answer,
          });
        } catch (error: any) {
          console.log(error.message);
          if (error.message === "Submission is already completed") {
            setMessageNotify(error.message);
            setIsOpenModal(true);
            exitFullScreen();
          }
          return;
        }
      }

      // Mark as submitted to prevent double submission
      hasSubmittedTest.current = true;

      // Submit test
      const res = await submitTest(currentSubmissionId);

      if (res.kind === SEVER_ACTION_KIND.OK) {
        router.push(
          `${APP_ROUTERS.POINT_DAILY_CHALLENGES}?score=${res.data?.score}&contestId=${contestId}&revised=${revised}&classId=${classId}&submissionId=${currentSubmissionId}`
        );
      } else {
        throw new Error("Failed to submit test");
      }
    } catch (error) {
      console.error("Error in submitTheTest:", error);
      // Reset flags on error to allow retry
      isSubmittingTest.current = false;
      hasSubmittedTest.current = false;
      // Show error message
      setMessageNotify("Failed to submit test. Please try again.");
      setIsOpenModal(true);
    } finally {
      isSubmittingTest.current = false;
    }
  }, [router, contestId, revised, classId, exitFullScreen]);

  // Modal handlers
  const handleCloseModalSubmit = useCallback(() => {
    if (!isSubmittingTest.current) {
      setIsOpenModalSubmit(false);
    }
  }, []);

  const handleConfirmSubmit = useCallback(() => {
    setIsOpenModalSubmit(false);
    submitTheTest();
  }, [submitTheTest]);

  // Fullscreen handlers
  const enterFullScreen = useCallback(() => {
    const element = fullscreen.current;
    if (element?.requestFullscreen) {
      element
        .requestFullscreen()
        .then(() => {
          setFullScreenCheck(true);
        })
        .catch((error) => {
          console.error("Failed to enter fullscreen:", error);
          setFullScreenCheck(false);
        });
    }
  }, []);

  const handleFullscreenChange = useCallback(() => {
    if (!isOpenModalSubmit && !isOpenModal) {
      if (document.fullscreenElement) {
        setFullScreenCheck(true);
      } else {
        setFullScreenCheck(false);
      }
    }
  }, [isOpenModal, isOpenModalSubmit]);

  // Timer configuration
  const time = useMemo(() => {
    const now = new Date().getTime();
    return {
      targetTime: now + duration * 1000 - 1000,
      toTime: now + 45 * 3600 * 1000,
    };
  }, [duration]);

  // Initialize on mount
  useEffect(() => {
    handlePrepareStart();
  }, [handlePrepareStart]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      if (abortController.current) {
        abortController.current.abort();
      }
      // Reset all flags
      hasStarted.current = false;
      isInitializing.current = false;
      isSubmittingAnswer.current = false;
      isSubmittingTest.current = false;
      hasSubmittedTest.current = false;
    };
  }, []);

  // Fullscreen setup
  useEffect(() => {
    if (!document.fullscreenElement) {
      enterFullScreen();
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [enterFullScreen, handleFullscreenChange]);

  // Render modals
  const renderModals = () => {
    if (typeof document === "undefined") {
      return null;
    }

    return createPortal(
      <>
        {/* Submit Confirmation Modal */}
        <ModalConfirmSubmit
          isOpen={isOpenModalSubmit}
          closeModal={handleCloseModalSubmit}
          onSubmit={handleConfirmSubmit}
        />

        {/* Timeout/Error Notification Modal */}
        <ModalNotifyTimeOut isOpen={isOpenModal} title={messageNotify} />
        {/* Fullscreen Warning Modal */}
        {!fullScreenCheck && (
          <Modal
            dialogPanelClassName="z-[101]"
            title={includeContest.includes(contestId) ? "Cảnh báo" : "Warning"}
            isOpen={!fullScreenCheck}
            onClose={() => {
              setFullScreenCheck(false);
            }}
          >
            <div className="text-xl font-semibold">
              {includeContest.includes(contestId)
                ? "Bạn chưa vào chế độ toàn màn hình"
                : "You are not in full screen mode"}
            </div>
            <div className="mt-2 text-base font-semibold">
              {includeContest.includes(contestId)
                ? "Vui lòng bật chế độ toàn màn hình để có thể làm bài tập"
                : "Please turn on full screen mode to be able to do the exercise"}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={enterFullScreen}
                className="flex items-center gap-1 rounded-2xl bg-amberGold px-5 py-2 text-base font-bold"
              >
                <span>
                  {includeContest.includes(contestId) ? "Đồng ý" : "Confirm"}
                </span>
              </button>
            </div>
          </Modal>
        )}
      </>,
      document.body
    );
  };

  return (
    <>
      <LoadingContainer
        loading={loading}
        className="fixed h-screen w-screen"
        onContextMenu={event => event.preventDefault()}
        id="exercise-loading"
        ref={fullscreen as React.RefObject<HTMLDivElement>}
      >
        <div className="relative h-[136%]">
          <div className="absolute w-full">
            <Image
              src={background}
              alt="Background"
              priority
              className="h-screen w-full object-cover"
            />
            <div className="absolute inset-0 h-full bg-blue-900 opacity-90"></div>
          </div>

          <div className="flex w-full justify-between px-20">
            <div className="w-full">
              {question.type === QUESTION_TYPE.FILL_BLANK && (
                <QFillAnswer
                  time={time}
                  title="Exercise"
                  imageMascot={
                    <Image
                      src={mascot.INVENTED}
                      alt="question"
                      priority
                      className="absolute right-20 w-3/5 -translate-y-1/2"
                    />
                  }
                  imageQuestions={imageQuestions}
                  onPreviewImage={setPreview}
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
                  title="Exercise"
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
                  onPreviewImage={setPreview}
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
                  title="Exercise"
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
                  order={orderQuestion}
                  onNext={() => handleNextBackQuestion(ACTION_BUTTON.NEXT)}
                  onBack={() => handleNextBackQuestion(ACTION_BUTTON.BACK)}
                  questionContent={question.questionText}
                  onPreviewImage={setPreview}
                  onCompleteTime={submitTheTest}
                  totalQuestion={totalQuestion}
                />
              )}
            </div>

            <div className="relative flex w-1/5 min-w-[320px] flex-col items-center gap-6 pt-6 max-[1180px]:min-w-60">
              <QuestionList
                totalQuestion={totalQuestion ?? 0}
                curQuestion={orderQuestion}
                onSelect={handleSelectQuestion}
                listQuestionDone={listQuestionDone}
              />
              <button
                type="button"
                disabled={
                  isSubmittingTest.current ||
                  hasSubmittedTest.current ||
                  loading
                }
                onClick={() => {
                  console.log("Opening submit modal");
                  exitFullScreen();
                  setIsOpenModalSubmit(true);
                }}
                className={`flex items-center gap-1 rounded-2xl px-5 py-2 text-2xl font-bold transition-colors ${
                  isSubmittingTest.current ||
                  hasSubmittedTest.current ||
                  loading
                    ? "cursor-not-allowed bg-gray-400 opacity-50"
                    : "bg-amberGold hover:bg-yellow-400"
                }`}
              >
                <span>
                  {isSubmittingTest.current
                    ? "Submitting..."
                    : hasSubmittedTest.current
                      ? "Submitted"
                      : intl.formatMessage({ id: "common.button.submit_test" })}
                </span>
              </button>
            </div>
          </div>
        </div>

        <TabFocusAlert submissionId={submissionId} />
        <ToastProvider />
        {preview && (
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-70"
            role="button"
            aria-label="Close preview modal"
            tabIndex={0}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setPreview(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" || e.key === "Enter") {
                setPreview(null);
              }
            }}
          >
            <div className="relative aspect-video max-h-[80vh] w-[80vw] overflow-hidden overflow-y-auto rounded-lg bg-white p-5 md:w-[50vw]">
              <div className="relative size-full">
                <Image
                  src={preview}
                  alt="Preview"
                  fill
                  quality={100}
                  onContextMenu={e => e.preventDefault()}
                  className="select-none object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setPreview(null)}
                className="absolute right-2 top-2 z-10 rounded-full bg-orange-600 p-2 text-white transition-colors"
              >
                <IoMdClose />
              </button>
            </div>
          </div>
        )}
      </LoadingContainer>

      {renderModals()}
    </>
  );
};

export { Exercise };
