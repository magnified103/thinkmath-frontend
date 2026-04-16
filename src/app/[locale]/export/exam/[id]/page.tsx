'use client';

import type { ProblemSetDto, QuestionDetailData } from '@/types';

import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from 'react';
import { getQuestionsByProblemSet } from "@/actions/server/problem/getQuestion";
import { getProblemById } from "@/actions/server/problems";
import { BackButton } from "@/components";
import { UploadPlaceholder } from "@/components/features/Contest/EditImageContest";
import { QuestionViewer } from "./QuestionViewer";

export default function Page() {
  const params = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const problemSetId = params.id;
  const [problemInfo, setProblemInfo] = useState<ProblemSetDto | null>(null);
  const [questions, setQuestions] = useState<QuestionDetailData[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const [problem, questions] = await Promise.all([
          getProblemById(problemSetId),
          getQuestionsByProblemSet(problemSetId)
        ]);
        setProblemInfo(problem.data);
        setQuestions(
          (questions.data as any).map((q: any) => ({
            id: q.question.id,
            createDto: {
              questionText: q.question.questionText,
              level: q.question.level,
              difficulty: q.question.difficulty,
              type: q.question.type,
              description: q.question.description,
              public: q.question.isPublic,
            },
            score: q.score,
            questionChoices:
              q.question.type === "FILL_BLANK" &&
              q.question.questionChoices.length === 1
                ? [...q.question.questionChoices[0].choice.split("_NEWLINE")].map(
                    questionChoice => ({
                      choice: questionChoice,
                      isCorrect: true,
                      image: "",
                    })
                  )
                : q.question.questionChoices,
            questionMetadata: q.question.questionMetadata,
            edit: false,
          }))
        );
        setIsLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
      }
    };

    getData().then();
  }, [problemSetId]);

  useEffect(() => {
    if (isLoading || !containerRef.current) {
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
  }, [isLoading]);

  return (
    <main ref={containerRef}>
      {problemInfo && (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center gap-10">
          <div className="absolute left-10 top-10 print:hidden">
            <BackButton />
          </div>

          {problemInfo.image && problemInfo.image !== ''
            ? (
                <Image
                  className="rounded-md object-cover"
                  src={problemInfo.image}
                  alt="Avatar"
                  width={200}
                  height={200}
                />
              )
            : (
                <UploadPlaceholder />
              )}

          <div className="space-y-4 text-3xl">
            <div>
              <span className="font-semibold">Quiz Name:</span>
              {' '}
              {problemInfo.name}
            </div>
            <div>
              <span className="font-semibold">Grade:</span>
              {' '}
              {problemInfo.level}
            </div>
          </div>

        </div>
      )}
      <div className="flex w-full flex-col-reverse">
        {questions.map((question, index) => (
          <QuestionViewer
            key={question.id}
            question={question}
            index={index}
          />
        ))}
      </div>
    </main>
  );
};
