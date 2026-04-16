"use client";
import type {
  ProblemInfo,
  QuestionDetailData,
  QuestionInProblem,
} from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { getProblemById, updateProblem } from "@/actions/server/problem";
import { getQuestionsByProblemSet } from "@/actions/server/problem/getQuestion";
import { BackButton, Input, ModalUploadImmediately } from "@/components";
import { Container } from "@/components/basics/Container";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import { Sidebar } from "@/components/layout/sidebar";
import { useHeaderHeight } from "@/hooks";
import { useProfileDetailStore } from "@/stores";
import { showMessageSuccess } from "@/utils";
import { EditImage, UploadPlaceholder } from "../Contest/EditImageContest";
import { QuestionEditor } from "./QuestionEditor";
import { QuestionViewer } from "./QuestionViewer";

type QuizEditorProps = {
  problemsetId: string;
};

const QuizEditor = ({ problemsetId }: QuizEditorProps) => {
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
  const [uploadQuestion, setSetUploadQuestion] = useState<boolean>(false);
  const [isUploadFile, setIsUploadFile] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState(false);
  const [cacheSaving, setCacheSaving] = useState(false);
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
    setCacheSaving(true);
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

  const handlerGetQuestionByProblemSet = useCallback(async () => {
    const response = await getQuestionsByProblemSet(problemsetId);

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
        q.question.questionChoices.length > 0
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
  }, [problemsetId]);

  const handlerGetProblemSet = useCallback(async () => {
    return ((await getProblemById(problemsetId)) as any).data;
  }, [problemsetId]);

  const saveProblem = useCallback((questionsInProblem: QuestionInProblem[]) => {
    return updateProblem(problemsetId, {
      name: problemInfo.name,
      image: problemInfo.image,
      level: problemInfo.level,
      isPublic: problemInfo.isPublic,
      questionsInProblem,
    } as any);
  }, [problemsetId, problemInfo.name, problemInfo.image, problemInfo.level, problemInfo.isPublic]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuIndex(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    handlerGetProblemSet().then((res) => {
      setProblemInfo(res as any);
    });
    handlerGetQuestionByProblemSet().then((res) => {
      setQuestions(res as any);
    });
  }, [handlerGetProblemSet, handlerGetQuestionByProblemSet]);

  useEffect(() => {
    if (cacheSaving && problemInfo) {
      const formattedQuestions: QuestionInProblem[] = questions
        .filter(question => question.id !== undefined)
        .map((question, index) => ({
          questionId: question.id as string,
          score: question.score,
          important: true,
          questionOrder: index,
        }));
      saveProblem(formattedQuestions).then(() => {
        setCacheSaving(false);
      });
    }
  }, [cacheSaving, problemInfo, questions, saveProblem]);

  useEffect(() => {
    if (isSaving && problemInfo) {
      if (problemsetId) {
        saveProblem(problemInfo.questionsInProblem).then(() => {
          setIsSaving(false);
          showMessageSuccess("Successfully");
          router.push("/dashboard/teacher/exam");
        });
      }
    }
  }, [isSaving, problemInfo, problemsetId, router, saveProblem]);

  return (
    <div className="flex h-fit w-full" style={{ paddingTop: `${height}px` }}>
      {uploadQuestion && (
        <ModalUploadImmediately
          isOpen={uploadQuestion}
          onClose={() => setSetUploadQuestion(false)}
          folderName="upload-question"
          problemId={problemsetId}
          problem={problemInfo}
          type=".zip, .tex"
          setResult={(data) => {
            if (data) {
              setSetUploadQuestion(false);
              showMessageSuccess("Successfully");
              window.location.reload();
            }
          }}
        />
      )}
      <Sidebar />
      <div className="flex h-auto justify-center md:w-11/12 lg:w-11/12 xl:w-11/12">
        <div className="mt-8 h-auto w-10/12 p-4">
          <div className="my-4">
            <BackButton />
          </div>
          <Container
            title="Quiz Editor"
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
                  value={problemInfo.level}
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
            <button
              type="button"
              className="ml-4 mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold
              text-white"
              onClick={() => {
                setSetUploadQuestion(true);
              }}
            >
              Upload Question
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
                            setCacheSaving(true);
                          }}
                        />
                      )}
                </div>
              ))}
            </div>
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
          </Container>
        </div>
      </div>
      {isUploadFile && (
        <EditImage
          isOpen={isUploadFile}
          onClose={() => setIsUploadFile(false)}
          folderName="problem-image"
          avatar={problemInfo.image}
          onUploadSuccess={(url) => {
            setProblemInfo(prev => ({ ...prev, image: url }));
          }}
        />
      )}
    </div>
  );
};

export { QuizEditor };
