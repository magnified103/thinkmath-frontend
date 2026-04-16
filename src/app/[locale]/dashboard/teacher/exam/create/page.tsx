"use client";
import type {
  ProblemInfo,
  QuestionDetailData,
  QuestionInProblem,
} from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { addProblem } from "@/actions/server/problem/problem";
import { BackButton, Input } from "@/components";
import { Container } from "@/components/basics/Container";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import {
  EditImage,
  UploadPlaceholder,
} from "@/components/features/Contest/EditImageContest";
import { QuestionEditor } from "@/components/features/Quiz/QuestionEditor";
import { QuestionViewer } from "@/components/features/Quiz/QuestionViewer";
import { Sidebar } from "@/components/layout/sidebar";
import { useHeaderHeight } from "@/hooks";
import { useProfileDetailStore } from "@/stores";
import { showMessageSuccess } from "@/utils";

function QuizCreator() {
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const height = useHeaderHeight();
  const [problemInfo, setProblemInfo] = useState<ProblemInfo>({
    name: "",
    questionsInProblem: [],
    level: 12,
    isPublic: true,
    image: "",
    ownerId: user?.id,
  });
  const [questions, setQuestions] = useState<QuestionDetailData[]>([]);
  const [isUploadFile, setIsUploadFile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [menuIndex, setMenuIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const swapQuestions = (index1: number, index2: number) => {
    if (index2 < 0 || index2 >= questions.length) {
      return;
    }

    const newQuestions = [...questions];
    [newQuestions[index1], newQuestions[index2]] = [
      newQuestions[index2],
      newQuestions[index1],
    ];

    setQuestions(newQuestions);
  };

  const moveQuestionUp = (index: number) => {
    if (index === questions.length - 1) {
      return;
    }
    swapQuestions(index, index + 1);
  };

  const moveQuestionDown = (index: number) => {
    if (index === 0) {
      return;
    }
    swapQuestions(index, index - 1);
  };

  function toggleMenu(index: number) {
    setMenuIndex(prev => (prev === index ? null : index));
  }

  useEffect(() => {
    if (isSaving && problemInfo) {
      addProblem(problemInfo).finally(() => {
        setIsSaving(false);
        showMessageSuccess("Successfully");
        router.push("/dashboard/teacher/exam");
      });
    }
  }, [isSaving, problemInfo, router]);

  return (
    <div className="flex h-fit w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex h-auto justify-center md:w-11/12 lg:w-11/12 xl:w-11/12">
        <div className="mt-8 h-auto w-10/12 p-4">
          <div className="my-4">
            <BackButton />
          </div>
          <Container
            title="Exam"
            element={
              <button
                type="button"
                className="my-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
                onClick={() => {
                  const formattedQuestions: QuestionInProblem[] = questions
                    .filter(question => question.id !== undefined)
                    .map((question, index) => ({
                      questionId: question.id as string,
                      score: question.score,
                      important: true,
                      questionOrder: index,
                    }));

                  setProblemInfo(prev => ({
                    ...prev,
                    name: prev?.name || "",
                    questionsInProblem: formattedQuestions,
                  }));
                  setIsSaving(true);
                }}
              >
                Save
              </button>
            }
          >
            <button
              type="button"
              className="relative mb-3 size-40 min-w-40 cursor-pointer rounded-md"
              onClick={() => setIsUploadFile(true)}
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
            <h2 className="pb-1 text-xl font-medium">Exam name</h2>
            <Input
              placeholder="Enter exam name"
              value={problemInfo.name}
              onChange={e =>
                setProblemInfo(prev => ({ ...prev, name: e.target.value }))}
            />

            <div className="my-6 flex justify-between gap-20">
              {/* <div className="w-1/2">
                <h2 className="pb-1 text-xl font-medium">Subject</h2>
                <InputSelect options={[]} placeholder="Select subject" />
              </div> */}
              <div className="w-1/2">
                <h2 className="pb-1 text-xl font-medium">Grade</h2>
                <InputSelect
                  options={[
                    { value: 1, label: "1" },
                    { value: 2, label: "2" },
                    { value: 3, label: "3" },
                    { value: 4, label: "4" },
                    { value: 5, label: "5" },
                    { value: 6, label: "6" },
                    { value: 7, label: "7" },
                    { value: 8, label: "8" },
                    { value: 9, label: "9" },
                    { value: 10, label: "10" },
                    { value: 11, label: "11" },
                    { value: 12, label: "12" },
                  ]}
                  placeholder={(problemInfo.level ?? 12).toString()}
                  onChange={e =>
                    setProblemInfo(prev => ({
                      ...prev,
                      level: (e as any).value,
                    }))}
                />
              </div>
            </div>
            <button
              type="button"
              className="rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                setQuestions([
                  ...questions,
                  {
                    createDto: {
                      questionText: "",
                      level: 12,
                      difficulty: "BASIC",
                      type: "MULTIPLE_CHOICE",
                      description: "",
                      public: true,
                    },
                    score: 0,
                    edit: true,
                    questionChoices: [],
                    questionMetadata: [],
                    solutionMetadata: [],
                  },
                ]);
              }}
            >
              Add question
            </button>
            <div className="flex w-full flex-col-reverse">
              {questions.map((question, index) => (
                <div key={question.id ?? `new-question-${index}`} className="relative">
                  <div className="absolute -right-12 top-20 z-10 flex flex-col gap-2">
                    <button
                      type="button"
                      className="flex size-8 items-center justify-center rounded bg-amberGold text-sm font-bold text-white duration-200 hover:scale-110 disabled:bg-gray-300"
                      onClick={() => moveQuestionUp(index)}
                      disabled={index === questions.length - 1}
                      title="Di chuyển lên trên (tăng thứ tự)"
                    >
                      ↑
                    </button>
                    <div className="flex h-7 w-8 items-center justify-center rounded bg-gray-200 text-xs font-bold text-gray-700">
                      {index + 1}
                    </div>
                    <button
                      type="button"
                      className="flex size-8 items-center justify-center rounded bg-amberGold text-sm font-bold text-white duration-200 hover:scale-110 disabled:bg-gray-300"
                      onClick={() => moveQuestionDown(index)}
                      disabled={index === 0}
                      title="Di chuyển xuống dưới (giảm thứ tự)"
                    >
                      ↓
                    </button>
                  </div>

                  {!question.edit
                    ? (
                        <QuestionViewer
                          index={index}
                          question={question}
                          setQuestions={setQuestions}
                          menuIndex={menuIndex}
                          menuRef={menuRef as React.RefObject<HTMLDivElement>}
                          toggleMenu={toggleMenu}
                        />
                      )
                    : (
                        <QuestionEditor
                          index={index}
                          question={question}
                          questions={questions}
                          onUpdate={(value) => {
                            setQuestions(value);
                          }}
                        />
                      )}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                const formattedQuestions: QuestionInProblem[] = questions
                  .filter(question => question.id !== undefined)
                  .map((question, index) => ({
                    questionId: question.id as string,
                    score: Math.floor(100 / questions.length),
                    important: true,
                    questionOrder: index,
                  }));

                setProblemInfo(prev => ({
                  ...prev,
                  name: prev?.name || "",
                  questionsInProblem: formattedQuestions,
                }));
                setIsSaving(true);
              }}
            >
              Save
            </button>
          </Container>
        </div>
      </div>
      {isUploadFile && (
        <EditImage
          isOpen={isUploadFile}
          onClose={() => setIsUploadFile(false)}
          folderName="problem-image"
          onUploadSuccess={(url) => {
            setProblemInfo(prev => ({ ...prev, image: url }));
          }}
        />
      )}
    </div>
  );
}

export default QuizCreator;
