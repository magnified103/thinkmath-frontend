"use client";
import Image from "next/image";
import AutoResizeTextarea from "@/components/basics/Textarea/AutoResizeTextarae";

type QuestionChoiceItemProps = {
  choice: any;
  index: number;
  questionType: string;
  onChoiceUpdate: (index: number, updatedChoice: any) => void;
  onChoiceDelete: (index: number) => void;
  onAddImage: (index: number) => void;
  onDeleteImage: (index: number) => void;
  onPreview: (data: string) => void;
};

export function QuestionChoiceItem({
  choice,
  index,
  questionType,
  onChoiceUpdate,
  onChoiceDelete,
  onAddImage,
  onDeleteImage,
  onPreview,
}: QuestionChoiceItemProps) {
  const handleTextChange = (value: string) => {
    onChoiceUpdate(index, {
      ...choice,
      choice: value,
    });
  };

  const handleCorrectChange = () => {
    if (questionType === "MULTIPLE_CHOICE") {
      onChoiceUpdate(index, {
        ...choice,
        isCorrect: true,
      });
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg border px-3 py-1">
      <div className="flex w-full items-center justify-between">
        <span>Answer</span>
        <button
          className="float-right my-2 w-fit rounded-lg bg-amberGold px-5 py-1 font-bold"
          type="button"
          onClick={() => onPreview(choice.choice)}
        >
          Preview
        </button>
      </div>

      <AutoResizeTextarea
        placeholder="Enter answer"
        value={choice.choice}
        onChange={e => handleTextChange(e.target.value)}
      />

      {questionType === "MULTIPLE_CHOICE" && (
        <div className="flex w-full flex-col gap-2">
          <button
            type="button"
            className="whitespace-nowrap rounded-lg bg-amberGold px-5 py-3 font-bold"
            onClick={() => onAddImage(index)}
          >
            Add image
          </button>
          {choice.image
            ? (
                <>
                  <div className="flex w-full items-center gap-2">
                    <div className="relative aspect-video h-auto w-full">
                      <Image
                        src={choice.image}
                        alt="choice image"
                        fill
                        style={{ objectFit: "contain" }}
                        sizes="100vw"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="w-fit whitespace-nowrap rounded-lg bg-amberGold px-5 py-1 font-bold"
                    onClick={() => onDeleteImage(index)}
                  >
                    Delete Image
                  </button>
                </>
              )
            : (
                <></>
              )}
        </div>
      )}

      <div className="flex items-center gap-2">
        <span>Correct answer</span>
        <input
          type="checkbox"
          className="rounded"
          checked={choice.isCorrect}
          onChange={handleCorrectChange}
        />
      </div>

      <button
        type="button"
        className="w-fit whitespace-nowrap rounded-lg bg-amberGold px-5 py-1 font-bold"
        onClick={() => onChoiceDelete(index)}
      >
        Delete
      </button>
    </div>
  );
}
