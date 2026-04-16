'use client';

import type { AnswerDetailOfQuestion } from "@/actions/server/questions";
import type { QuestionMetadata, QuestionType } from '@/types';

import { useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from 'react';
import { getAnswerSubmission } from "@/actions/server/questions";
import { BackButton } from "@/components";
import { FillInBlankPrint } from "@/components/features/ExerciseAnswer/export-history/fill-in-blank-print";
import { MultipleChoicePrint } from "@/components/features/ExerciseAnswer/export-history/multiple-choice-print";
import { QUESTION_TYPE } from '@/constants';
import { DateUtil } from "@/utils";

type SubProps = {
  order: number;
  questionData: AnswerDetailOfQuestion;
  showKey: boolean;
};

const SubExercisesAnswer = ({
  order,
  questionData,
  showKey,
}: SubProps) => {
  const [imageQuestions, setImageQuestions] = useState<{
    questionMetadata: QuestionMetadata[];
    solutionMetadata: QuestionMetadata[];
  }>();
  const [rightAnswer, setRightAnswer] = useState<string>('');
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
    questionText: '',
    questionId: '',
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    description: '',
    answerContent: '',
  });

  const handleSetQuestionData = (data: AnswerDetailOfQuestion) => {
    const curQuestion = {
      questionText: data?.question?.questionText ?? '',
      questionId: data?.question?.id ?? '',
      type: (data?.question?.type as QuestionType) ?? QUESTION_TYPE.FILL_BLANK,
      answerContent: data?.answer ?? '',
      description: data?.question?.description ?? '',
    };

    if (data?.question?.type === QUESTION_TYPE.FILL_BLANK) {
      setRightAnswer(data?.question?.questionChoices?.[0]?.choice ?? '');
    } else if (data?.question?.type === QUESTION_TYPE.MULTIPLE_CHOICE) {
      const correctItem = data?.question?.questionChoices?.find(
        item => item.isCorrect,
      );
      setRightAnswer(correctItem?.id ?? '');
    }

    setQuestion(curQuestion);

    const listChoices = Array.isArray(data?.question?.questionChoices)
      ? data.question.questionChoices.map(({ id, choice, image }) => ({
          id: id ?? '',
          choice: choice ?? '',
          image: image ?? null,
        }))
      : [];
    setChoices(listChoices);

    const imgQuestion = {
      questionMetadata: data?.question?.questionMetadata ?? [],
      solutionMetadata: data?.question?.solutionMetadata ?? [],
    };
    setImageQuestions(imgQuestion);
  };

  // Use the questionData prop when component mounts or when it changes
  useEffect(() => {
    if (questionData) {
      handleSetQuestionData(questionData);
    }
  }, [questionData]);

  return (
    <div className="flex h-screen w-full justify-between bg-blue-900/90 px-10">
      {question.type === QUESTION_TYPE.FILL_BLANK && (
        <FillInBlankPrint
          listImgs={imageQuestions}
          questionClassName="w-full"
          order={order}
          myAnswer={question.answerContent}
          rightAnswer={rightAnswer}
          questionContent={question.questionText}
          type="FillInBlank"
          showKey={showKey}
        />
      )}
      {question.type === QUESTION_TYPE.MULTIPLE_CHOICE && (
        <MultipleChoicePrint
          listImgs={imageQuestions}
          choices={choices}
          myAnswer={question.answerContent}
          rightAnswer={rightAnswer}
          order={order}
          questionContent={question.questionText}
          type="Multichoice"
          showKey={showKey}
        />
      )}
    </div>
  );
};

const ExportHistoryPage = () => {
  const searchParam = useSearchParams();
  const submissionId = searchParam?.get('submissionId') ?? '';
  const showKey = searchParam?.get('showKey') === 'true';
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [answers, setAnswers] = useState<AnswerDetailOfQuestion[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getResultAnswerOfQuestion = async () => {
      setIsLoading(true);

      const res = await getAnswerSubmission(submissionId);

      if (res && res.data) {
        setAnswers(res.data);
      }
      setIsLoading(false);
    };

    getResultAnswerOfQuestion().then();
  }, [submissionId]);

  useEffect(() => {
    if (isLoading || answers.length === 0 || !containerRef.current) {
      return;
    }

    let timeoutId: NodeJS.Timeout | null = null;
    let printTimeoutId: NodeJS.Timeout | null = null;
    let scrollResetTimeoutId: NodeJS.Timeout | null = null;
    let fallbackTimeoutId: NodeJS.Timeout | null = null;
    // Use AbortController for proper event listener cleanup
    const abortController = new AbortController();

    const handlePrint = () => {
      printTimeoutId = setTimeout(() => window.print(), 100);
    };

    const fixLazyLoading = () => {
      const images = containerRef.current!.querySelectorAll('img');

      // Force load all lazy images
      images.forEach((img) => {
        // Remove lazy loading attributes
        img.removeAttribute('loading');
        img.setAttribute('loading', 'eager');

        // Force trigger loading by updating src if it has data-src (common lazy loading pattern)
        const dataSrc = img.getAttribute('data-src');
        if (dataSrc && !img.src) {
          img.src = dataSrc;
        }

        // Force intersection observer lazy images to load
        if (img.style.display === 'none' || img.style.visibility === 'hidden') {
          img.style.display = '';
          img.style.visibility = 'visible';
        }

        // Trigger loading by briefly adding to viewport simulation
        const rect = img.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
          img.scrollIntoView({ behavior: 'instant', block: 'nearest' });
          scrollResetTimeoutId = setTimeout(() => window.scrollTo(0, 0), 10); // Reset scroll
        }
      });

      return images;
    };

    const waitForImages = () => {
      const images = fixLazyLoading();
      console.log('[Image count after lazy fix]', images.length);

      if (images.length === 0) {
        handlePrint();
        return;
      }

      let loadedCount = 0;
      const totalImages = images.length;

      const handleImageLoad = () => {
        loadedCount += 1;
        console.log(`[Image loaded] ${loadedCount}/${totalImages}`);
        if (loadedCount === totalImages) {
          handlePrint();
        }
      };

      for (const img of images) {
        if (img.complete && img.naturalHeight !== 0) {
          handleImageLoad();
        } else {
          img.addEventListener('load', handleImageLoad, { signal: abortController.signal });
          img.addEventListener('error', handleImageLoad, { signal: abortController.signal });

          // Force reload if src exists but image isn't loading
          if (img.src && !img.complete) {
            const currentSrc = img.src;
            img.src = '';
            img.src = currentSrc;
          }
        }
      }

      // Extended fallback for lazy images
      fallbackTimeoutId = setTimeout(() => {
        console.warn('Some images may not have loaded, proceeding with print');
        handlePrint();
      }, 15000); // 15 seconds for lazy images
    };

    // Longer delay to allow lazy loading to initialize
    timeoutId = setTimeout(waitForImages, 500);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (printTimeoutId) {
        clearTimeout(printTimeoutId);
      }
      if (scrollResetTimeoutId) {
        clearTimeout(scrollResetTimeoutId);
      }
      if (fallbackTimeoutId) {
        clearTimeout(fallbackTimeoutId);
      }
      abortController.abort();
    };
  }, [isLoading, answers]);

  const getUsername = () => {
    if (answers.length === 0) {
      return '';
    }
    const profile = answers[0].attemptProblemSetSubmit.user.profile;
    return `${profile.familyName} ${profile.middleName} ${profile.lastName}`;
  };

  return (
    <main ref={containerRef}>
      <div className="relative flex min-h-screen w-full items-center justify-center bg-gray-100 p-12 print:bg-white print:p-8">
        <div className="absolute left-10 top-10 print:hidden">
          <BackButton />
        </div>
        {answers && answers.length > 0 && (
          <div className=" w-full max-w-3xl rounded-lg bg-white p-8 shadow-md print:border print:border-gray-300 print:shadow-none">

            <h1 className="mb-6 text-center text-3xl font-bold">
              Contest Report
            </h1>

            <div className="space-y-4 text-lg">
              <div>
                <span className="font-semibold">Contest Name:</span>
                {' '}
                {answers[0].attemptProblemSetSubmit.assignment.name}
              </div>

              <div>
                <span className="font-semibold">Score:</span>
                {' '}
                {answers[0].attemptProblemSetSubmit.score}
                {' '}
                /
                {answers[0].attemptProblemSetSubmit.assignment.maxScore}
              </div>

              <div>
                <span className="font-semibold">Username:</span>
                {' '}
                {answers[0].attemptProblemSetSubmit.user.username}
              </div>

              <div>
                <span className="font-semibold">Name:</span>
                {' '}
                {getUsername()}
              </div>

              <div>
                <span className="font-semibold">Submitted At:</span>
                {' '}
                {DateUtil.formatTimeWithTimeZone(answers[0].attemptProblemSetSubmit.submittedAt)}
              </div>

            </div>

            <hr className="my-6 border-gray-300 print:hidden" />

            <p className="text-center text-sm text-gray-500 print:hidden">
              Generated on
              {' '}
              {new Date().toLocaleString()}
            </p>
          </div>
        )}
      </div>

      {answers?.map((item, index) => (
        <SubExercisesAnswer
          key={item.id}
          order={index + 1}
          questionData={item}
          showKey={showKey}
        />
      ))}
    </main>
  );
};

export default ExportHistoryPage;
