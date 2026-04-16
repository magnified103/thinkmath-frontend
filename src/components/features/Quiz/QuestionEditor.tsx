"use client";
import type {
  QuestionDetailData,
  QuestionMetadata,
  SolutionMetadata,
} from "@/types";
import { useEffect, useState } from "react";
import { updateQuestion } from "@/actions/server/problem";
import { addQuestion } from "@/actions/server/question/addQuestion";
import {
  ImTexRender,
  Input,
  Modal,
  ModalUploadImmediately,
} from "@/components/basics";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import AutoResizeTextarea from "@/components/basics/Textarea/AutoResizeTextarae";
import { formatText } from "@/core";
import { LatexConverter } from "@/utils/converter/latex";
import { MetadataPreview } from "./MetadataPreview";
import { QuestionChoiceItem } from "./QuestionChoiceItem";
import { QuestionMetadataGrid } from "./QuestionMetadataGrid";
import { SolutionMetadataGrid } from "./SolutionMetadataGrid";

type QuestionEditorProp = {
  questions: QuestionDetailData[];
  question: QuestionDetailData;
  onUpdate: (questions: QuestionDetailData[]) => void;
  index: number;
};

const converter = new LatexConverter();

export function QuestionEditor({
  questions,
  question,
  index,
  onUpdate,
}: QuestionEditorProp) {
  const [localQuestion, setLocalQuestion] = useState(question);
  const [prevQuestion] = useState(question);
  const [debugQuestionLatex, setDebugQuestionLatex] = useState<string>("");
  const [debugAnswerLatex, setDebugAnswerLatex] = useState<string>("");
  const [orderMetadataIndex, setOrderMetadataIndex] = useState<number>(
    question.questionMetadata?.length + 1 || 1
  );

  const [metaDataPreview, setMetaDataPreview] = useState<string[]>([]);
  const [showUploadFile, setShowUploadFile] = useState<{
    status: boolean;
    folderName: string;
    index?: number;
  }>({ status: false, folderName: "" });
  const [preview, setPreview] = useState({
    question: false,
    images: Map<number, string>,
    explanation: false,
    answer: {
      data: "",
      open: false,
    },
  });

  const updateQuestions = (
    updatedQuestion: QuestionDetailData,
    status: "update" | "cancel"
  ) => {
    let newQuestions: QuestionDetailData[] = [];

    if (status === "cancel") {
      if (!localQuestion.id) {
        newQuestions = questions.filter((_, i) => i !== index);
      } else {
        console.log(question);
        newQuestions = questions.map((q, i) =>
          i === index
            ? {
                ...prevQuestion,
                edit: false,
              }
            : q
        );
      }
      onUpdate(newQuestions);
      return;
    }
    setLocalQuestion(updatedQuestion);
    console.log(updatedQuestion);
    newQuestions = questions.map((q, i) => (i === index ? updatedQuestion : q));

    onUpdate(newQuestions);
  };

  const handleSave = async () => {
    try {
      const newQuestion = { ...localQuestion, edit: false };
      console.log(newQuestion.solutionMetadata);
      if (localQuestion.id) {
        if (newQuestion.createDto.type === "FILL_BLANK") {
          // merge all choice in one with _NEWLINE
          await updateQuestion({
            createDto: newQuestion.createDto,
            id: newQuestion.id,
            questionChoices: [
              {
                choice: questions[index].questionChoices
                  ?.map(choice => choice.choice)
                  .join("_NEWLINE"),
                isCorrect: true,
                image: "",
              },
            ],
            questionMetadata: newQuestion.questionMetadata,
            solutionMetadata: newQuestion.solutionMetadata,
            score: newQuestion.score,
          } as any);
        } else {
          await updateQuestion({
            createDto: newQuestion.createDto,
            id: newQuestion.id,
            questionChoices: newQuestion.questionChoices,
            questionMetadata: newQuestion.questionMetadata,
            solutionMetadata: newQuestion.solutionMetadata,
            score: newQuestion.score,
          } as any);
        }
      } else {
        let res;

        if (localQuestion.createDto.type === "FILL_BLANK") {
          res = await addQuestion({
            createDto: newQuestion.createDto,
            questionChoices: [
              {
                choice: questions[index].questionChoices
                  ?.map(choice => choice.choice)
                  .join("_NEWLINE"),
                isCorrect: true,
                image: "",
              },
            ],
            questionMetadata:
              newQuestion.questionMetadata as QuestionMetadata[],
            solutionMetadata:
              newQuestion.solutionMetadata as SolutionMetadata[],
            score: newQuestion.score,
            edit: false,
          });
        } else {
          res = await addQuestion({
            createDto: newQuestion.createDto,
            questionChoices: newQuestion.questionChoices,
            questionMetadata:
              newQuestion.questionMetadata as QuestionMetadata[],
            solutionMetadata:
              newQuestion.solutionMetadata as SolutionMetadata[],
            score: newQuestion.score,
            edit: false,
          } as any);
        }
        newQuestion.id = (res as any).data.id;
      }
      // console.log(newQuestion);
      updateQuestions(newQuestion, "update");
    } catch (error) {
      console.error("Save failed:", error);
    }
  };

  useEffect(() => {
    (async () => {
      setDebugQuestionLatex(
        formatText(
          await converter.convert(localQuestion.createDto.questionText)
        )
      );
    })();
  }, [localQuestion.createDto.questionText]);

  useEffect(() => {
    (async () => {
      setDebugAnswerLatex(
        formatText(
          await converter.convert(
            localQuestion.createDto.description || "No explanation"
          )
        )
      );
    })();
  }, [localQuestion.createDto.description]);

  return (
    <div className="mt-5 flex flex-col rounded-xl bg-[#FFFAF0] p-4">
      {metaDataPreview.length > 0 && (
        <MetadataPreview
          urls={metaDataPreview}
          onClose={() => {
            setMetaDataPreview([]);
          }}
        />
      )}
      {showUploadFile.status && (
        <ModalUploadImmediately
          isOpen={showUploadFile.status}
          type=".jpeg, .jpg, .png"
          onClose={() => setShowUploadFile({ status: false, folderName: "" })}
          folderName={
            showUploadFile.folderName === "solution-metadata"
              ? "question-metadata"
              : showUploadFile.folderName
          }
          setResult={(value) => {
            if (value) {
              if (showUploadFile.folderName === "question-metadata") {
                updateQuestions(
                  {
                    ...localQuestion,
                    questionMetadata: [
                      ...(localQuestion.questionMetadata || []),
                      {
                        dataLink: (value as any).url,
                        type: "image",
                        orderIndex: orderMetadataIndex,
                      },
                    ],
                  },
                  "update"
                );
                setOrderMetadataIndex(orderMetadataIndex + 1);
              } else if (showUploadFile.folderName === "question-choice") {
                if (showUploadFile.index !== undefined) {
                  const updatedQuestionChoices = [
                    ...localQuestion.questionChoices,
                  ];
                  updatedQuestionChoices[showUploadFile.index] = {
                    ...updatedQuestionChoices[showUploadFile.index],
                    image: (value as any).url,
                  };
                  updateQuestions(
                    {
                      ...localQuestion,
                      questionChoices: updatedQuestionChoices,
                    },
                    "update"
                  );
                }
              } else if (showUploadFile.folderName === "solution-metadata") {
                updateQuestions(
                  {
                    ...localQuestion,
                    solutionMetadata: [
                      ...(localQuestion.solutionMetadata || []),
                      {
                        dataLink: (value as any).url,
                        type: "image",
                      },
                    ],
                  },
                  "update"
                );
              }
              setShowUploadFile({ status: false, folderName: "" });
            }
          }}
        />
      )}
      <h2 className="text-lg font-bold">Add choice question</h2>
      <hr className="mb-1" />
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex w-full items-center justify-between">
          <span>Question</span>
          <button
            className="float-right my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            type="button"
            onClick={() =>
              setPreview({
                ...preview,
                question: true,
              })}
          >
            Preview
          </button>
        </div>
        <AutoResizeTextarea
          placeholder="Enter question"
          value={localQuestion.createDto.questionText}
          onChange={e =>
            updateQuestions(
              {
                ...localQuestion,
                createDto: {
                  ...localQuestion.createDto,
                  questionText: e.target.value,
                },
              },
              "update"
            )}
        />
        <div className="flex w-full items-center gap-2">
          <button
            type="button"
            className="float-right my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            onClick={() => {
              setShowUploadFile({
                status: true,
                folderName: "question-metadata",
              });
            }}
          >
            Add image
          </button>
        </div>
        <QuestionMetadataGrid
          questionMetadata={localQuestion.questionMetadata || []}
          onPreview={url => setMetaDataPreview([url])}
          onDelete={(index) => {
            const updatedQuestionMetadata = [
              ...localQuestion.questionMetadata,
            ].filter((_, i) => i !== index);
            updatedQuestionMetadata.forEach((meta, i) => {
              meta.orderIndex = i + 1;
            });
            setOrderMetadataIndex(updatedQuestionMetadata.length + 1);
            updateQuestions(
              {
                ...localQuestion,
                questionMetadata: updatedQuestionMetadata,
              },
              "update"
            );
          }}
          onReorder={(updatedMetadata) => {
            updateQuestions(
              {
                ...localQuestion,
                questionMetadata: updatedMetadata,
              },
              "update"
            );
          }}
        />
        <span>Score</span>
        <Input
          type="number"
          value={localQuestion.score}
          onChange={e =>
            updateQuestions(
              {
                ...localQuestion,
                score: (e as any).target.value,
              },
              "update"
            )}
        />
        <div className="flex w-full items-center justify-between">
          <span>Answer Explanation</span>
          <button
            className="float-right my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            type="button"
            onClick={() =>
              setPreview({
                ...preview,
                explanation: true,
              })}
          >
            Preview
          </button>
        </div>
        <AutoResizeTextarea
          placeholder="Enter explanation"
          value={localQuestion.createDto.description}
          onChange={e =>
            updateQuestions(
              {
                ...localQuestion,
                createDto: {
                  ...localQuestion.createDto,
                  description: e.target.value,
                },
              },
              "update"
            )}
        />
        <div className="flex w-full items-center gap-2">
          <button
            type="button"
            className="float-right my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            onClick={() => {
              setShowUploadFile({
                status: true,
                folderName: "solution-metadata",
              });
            }}
          >
            Add image
          </button>
        </div>
        <SolutionMetadataGrid
          solutionMetadata={localQuestion.solutionMetadata || []}
          onPreview={url => setMetaDataPreview([url])}
          onDelete={(index) => {
            const updatedSolutionMetadata = [
              ...localQuestion.solutionMetadata,
            ].filter((_, i) => i !== index);
            updateQuestions(
              {
                ...localQuestion,
                solutionMetadata: updatedSolutionMetadata,
              },
              "update"
            );
          }}
          onReorder={(updatedMetadata) => {
            updateQuestions(
              {
                ...localQuestion,
                solutionMetadata: updatedMetadata,
              },
              "update"
            );
          }}
        />
        <span>Question type</span>
        <div className="flex justify-between">
          <InputSelect
            style={{ padding: "5px 1rem" }}
            options={[
              { label: "Choice", value: "MULTIPLE_CHOICE" },
              { label: "Fill", value: "FILL_BLANK" },
            ]}
            placeholder={
              localQuestion.createDto.type === "MULTIPLE_CHOICE"
                ? "Choice"
                : "Fill"
            }
            onChange={e =>
              updateQuestions(
                {
                  ...localQuestion,
                  createDto: {
                    ...localQuestion.createDto,
                    type: (e as any).value,
                  },
                  questionChoices: [],
                },
                "update"
              )}
          />
        </div>

        <div className="flex flex-col gap-2">
          <button
            className="w-fit rounded-lg bg-freshGreen px-5 py-1 font-bold text-white"
            type="button"
            onClick={() => {
              updateQuestions(
                {
                  ...localQuestion,
                  questionChoices: [
                    ...(localQuestion.questionChoices || []),
                    {
                      choice: "",
                      isCorrect:
                        localQuestion.createDto.type !== "MULTIPLE_CHOICE",
                    },
                  ],
                },
                "update"
              );
            }}
          >
            {localQuestion.createDto.type === "MULTIPLE_CHOICE"
              ? "Add Choice"
              : "Add Fill"}
          </button>
          {localQuestion.questionChoices?.map((choice, ansIndex) => (
            <QuestionChoiceItem
              key={choice.id ?? `choice-${ansIndex}`}
              choice={choice}
              index={ansIndex}
              questionType={localQuestion.createDto.type}
              onChoiceUpdate={(index, updatedChoice) => {
                const updatedChoices = [...localQuestion.questionChoices];
                updatedChoices[index] = updatedChoice;
                if (localQuestion.createDto.type === "MULTIPLE_CHOICE") {
                  updatedChoices.forEach((c, i) => {
                    // eslint-disable-next-line ts/no-unused-expressions
                    c.isCorrect === index && updatedChoice.isCorrect;
                  });
                }
                updateQuestions(
                  {
                    ...localQuestion,
                    questionChoices: updatedChoices,
                  },
                  "update"
                );
              }}
              onChoiceDelete={(index) => {
                const updatedChoices = [
                  ...localQuestion.questionChoices,
                ].filter((_, i) => i !== index);
                updateQuestions(
                  {
                    ...localQuestion,
                    questionChoices: updatedChoices,
                  },
                  "update"
                );
              }}
              onAddImage={(index) => {
                setShowUploadFile({
                  status: true,
                  folderName: "question-choice",
                  index,
                });
              }}
              onDeleteImage={(index) => {
                const updatedChoices = [...localQuestion.questionChoices];
                updatedChoices[index] = {
                  ...updatedChoices[index],
                  image: "",
                };
                updateQuestions(
                  {
                    ...localQuestion,
                    questionChoices: updatedChoices,
                  },
                  "update"
                );
              }}
              onPreview={(data) => {
                setPreview({
                  ...preview,
                  answer: {
                    data,
                    open: true,
                  },
                });
              }}
            />
          ))}
        </div>

        <Modal
          isOpen={preview.question}
          onClose={() => setPreview({ ...preview, question: false })}
          parentClassName="max-h-full overflow-y-auto"
          dialogPanelClassName="md:w-full aspect-video"
          containerClassName="w-10/12 xl:w-8/12"
        >
          <span className="mb-2 block font-bold">Raw View</span>
          <div className="overflow-auto">
            <pre className="whitespace-pre-wrap break-words px-4">
              {debugQuestionLatex}
            </pre>
          </div>
          <span className="mb-2 block font-bold">Latex View</span>
          {(() => {
            if (localQuestion.questionMetadata.length > 0) {
              const images = new Map<number, string>();
              localQuestion.questionMetadata.forEach((metadata, index) => {
                images.set(metadata.orderIndex, metadata.dataLink);
              });
              return (
                <ImTexRender
                  images={images}
                  content={localQuestion.createDto.questionText}
                  previewImage={false}
                />
              );
            } else {
              return (
                <ImTexRender
                  images={new Map()}
                  content={localQuestion.createDto.questionText}
                  previewImage={false}
                />
              );
            }
          })()}
        </Modal>
        <Modal
          isOpen={preview.explanation}
          onClose={() => setPreview({ ...preview, explanation: false })}
          parentClassName="max-h-full overflow-y-auto"
          dialogPanelClassName="md:w-full aspect-video"
          containerClassName="w-10/12 xl:w-8/12"
        >
          <div className="overflow-auto">
            <pre className="whitespace-pre-wrap break-words px-4">
              {debugAnswerLatex}
            </pre>
          </div>
          <span className="mb-2 block font-bold">Latex View</span>
          <div className="flex flex-col gap-2 p-4">
            {(() => {
              if (localQuestion.solutionMetadata.length > 0) {
                const images = new Map<number, string>();
                localQuestion.solutionMetadata.forEach((metadata, index) => {
                  images.set(index + 1, metadata.dataLink);
                });
                return (
                  <ImTexRender
                    images={images}
                    content={
                      localQuestion.createDto.description || "No explanation"
                    }
                    previewImage={false}
                  />
                );
              } else {
                return (
                  <ImTexRender
                    content={
                      localQuestion.createDto.description || "No explanation"
                    }
                    images={new Map()}
                    previewImage={false}
                  />
                );
              }
            })()}
          </div>
        </Modal>

        <Modal
          isOpen={preview.answer.open}
          onClose={() =>
            setPreview({ ...preview, answer: { data: "", open: false } })}
          containerClassName="w-full"
        >
          <div className="prose max-w-full break-words">
            <ImTexRender
              content={preview.answer.data}
              images={new Map()}
              previewImage={false}
            />
          </div>
        </Modal>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            type="button"
            className="w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
            onClick={() => {
              updateQuestions(
                {
                  ...localQuestion,
                  edit: false,
                },
                "cancel"
              );
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
