"use client";
import type { ProblemInfo, QuestionDetailData } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { getProblemById } from "@/actions/server/problem";
import { getQuestionsByProblemSet } from "@/actions/server/problem/getQuestion";
import { BackButton, Input } from "@/components";
import { Container } from "@/components/basics/Container";
import { Sidebar } from "@/components/layout/sidebar";
import { useHeaderHeight } from "@/hooks";
import { useProfileDetailStore } from "@/stores";
import { UploadPlaceholder } from "../Contest/EditImageContest";
import { QuestionViewer } from "./QuestionViewer";

type QuizEditorProps = {
  problemSetId: string;
};

const QuizViewer = ({ problemSetId }: QuizEditorProps) => {
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const height = useHeaderHeight();
  const [problemInfo, setProblemInfo] = useState<ProblemInfo>({
    name: "",
    questionsInProblem: [],
    level: 12,
    image: "",
    isPublic: true,
    ownerId: user?.id,
  });
  const [questions, setQuestions] = useState<QuestionDetailData[]>([]);

  const handlerGetQuestionByProblemSet = useCallback(async () => {
    const response = await getQuestionsByProblemSet(problemSetId);

    return (response.data as any).map((q: any) => ({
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
      solutionMetadata: q.question.solutionMetadata,
      edit: false,
    }));
  }, [problemSetId]);

  const handlerGetProblemSet = useCallback(async () => {
    return ((await getProblemById(problemSetId)) as any).data;
  }, [problemSetId]);

  useEffect(() => {
    handlerGetProblemSet().then((res) => {
      setProblemInfo(res as any);
    });
    handlerGetQuestionByProblemSet().then((res) => {
      setQuestions(res as any);
    });
  }, [handlerGetProblemSet, handlerGetQuestionByProblemSet]);

  return (
    <div className="flex h-fit w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex h-auto justify-center md:w-11/12 lg:w-11/12 xl:w-11/12">
        <div className="mt-8 h-auto w-10/12 p-4">
          <div className="my-4 flex gap-10">
            <BackButton />

            <button
              type="button"
              className="mt-4 self-start rounded-2xl bg-amberGold px-5 py-1 hover:bg-freshGreen hover:text-white"
              onClick={() => {
                router.push(`/export/exam/${problemSetId}`);
              }}
            >
              Export
            </button>
          </div>
          <Container title="Quiz Viewer">
            <button
              type="button"
              className="float-right mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                router.push(`/dashboard/teacher/exam/${problemSetId}/edit`);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="relative mb-3 size-40 min-w-40 cursor-pointer rounded-md"
              disabled
            >
              {problemInfo.image
                ? (
                    <Image
                      className="rounded-md object-cover"
                      src={problemInfo.image}
                      alt="Avatar"
                      fill
                    />
                  )
                : (
                    <UploadPlaceholder />
                  )}
            </button>
            <h2 className="pb-1 text-xl font-medium"> Quiz name </h2>
            <Input
              placeholder="Enter exam name"
              value={problemInfo.name}
              onChange={() =>
                setProblemInfo(prev => ({ ...prev, name: prev.name }))}
            />
            <div className="my-6 flex justify-between gap-20">
              {/* <div className="w-1/2">
                <h2 className="pb-1 text-xl font-medium">Subject</h2>
                <InputSelect options={[]} placeholder="Select subject" />
              </div> */}
              <div className="w-1/2">
                <h2 className="pb-1 text-xl font-medium"> Grade </h2>
                <Input
                  onChange={() =>
                    setProblemInfo(prev => ({
                      ...prev,
                      level: prev.level,
                    }))}
                  value={problemInfo.level}
                />
              </div>
            </div>
            <div className="flex w-full flex-col-reverse">
              {questions.map((question, index) => (
                <QuestionViewer
                  key={question.id ?? `question-${index}`}
                  question={question}
                  index={index}
                  isPreview={false}
                  menuIndex={null}
                  menuRef={null}
                  setQuestions={setQuestions}
                  toggleMenu={() => {}}
                />
              ))}
            </div>
            <button
              type="button"
              className="mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                router.push(`/dashboard/teacher/exam/${problemSetId}/edit`);
              }}
            >
              Edit
            </button>
          </Container>
        </div>
      </div>
    </div>
  );
};

export { QuizViewer };
