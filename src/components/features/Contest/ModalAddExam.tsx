"use client";
import type { ProblemData } from "./CreateEditRoundContest";
import type { AssignmentProblemSet } from "@/types/assignment";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Button,
  Checkbox,
  Form,
  FormControl,
  FormLabel,
  Input,
  Modal,
} from "@/components/basics";
import { InputSearchProblem } from "./InputSearchProblem";

type ModalAddExamProps = {
  isOpenModalUpdate: boolean;
  setIsOpenModalUpdate: React.Dispatch<React.SetStateAction<boolean>>;
  setListProblem: React.Dispatch<React.SetStateAction<ProblemData[]>>;
};

const ModalAddExam = ({
  isOpenModalUpdate,
  setIsOpenModalUpdate,
  setListProblem,
}: ModalAddExamProps) => {
  const [problem, setProblem] = useState<AssignmentProblemSet>();
  const handleCloseModalUpdate = () => {
    setIsOpenModalUpdate(false);
  };

  const schemaAddRound = z.object({
    duration: z.string().min(1, "Please enter round name"),
    submitLimit: z.string().min(1, "Please enter round name"),
    scorePercent: z
      .string()
      .min(1, "Please enter round name")
      .refine((value) => {
        const num = Number(value);
        return !Number.isNaN(num) && num <= 100;
      }, "Score percent must be a number less than 100"),
  });

  const form = useForm({
    resolver: zodResolver(schemaAddRound),
    defaultValues: {
      problemSetId: "",
      duration: "",
      submitLimit: "",
      scorePercent: "",
      allowViewDetail: false,
      allowViewScore: false,
      mixedOrder: false,
    },
  });

  const handleAddExam = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    const value = form.getValues();

    if (!problem) {
      return;
    }

    const problemData: ProblemData = {
      ...value,
      ...problem,
      scorePercent: Number(value.scorePercent),
      submitLimit: Number(value.submitLimit),
      duration: Number(value.duration),
    };
    setProblem(problemData);
    setListProblem((prev) => {
      const exists = prev.some(p => p.id === problemData.id);

      if (exists) {
        return prev;
      }

      return [...prev, { ...(problemData as ProblemData) }];
    });
    form.reset();
    setIsOpenModalUpdate(false);
  };

  return (
    <div>
      <Modal
        isOpen={isOpenModalUpdate}
        onClose={handleCloseModalUpdate}
        titleClassName="text-2xl font-semibold px-6 py-3"
        containerClassName="w-[70vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="max-h-[80vh] max-md:max-h-[70vh] md:w-full p-0"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] overflow-auto text-center m-auto p-6 pt-0"
        loading={false}
        hasSeparate
        title="Add round"
      >
        <Form form={form} className="w-full">
          <div>
            <FormLabel className="text-lg font-medium">Exam's name</FormLabel>
            <InputSearchProblem
              onChange={(problem: AssignmentProblemSet) => {
                setProblem(problem);
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-10">
            <FormControl
              name="duration"
              label={<span className="text-lg font-medium">Time(minute)</span>}
            >
              <Input />
            </FormControl>
            <FormControl
              name="submitLimit"
              label={
                <span className="text-lg font-medium">
                  Number of submissions
                </span>
              }
            >
              <Input />
            </FormControl>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <FormControl
              name="scorePercent"
              label={<span className="text-lg font-medium">Score Percent</span>}
            >
              <Input />
            </FormControl>
            <div></div>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <FormControl
              name="allowViewDetail"
              label={<span className="text-lg font-medium">See details</span>}
            >
              <Checkbox
                name="allowViewDetail"
                className="w-fit !border-none text-left"
              />
            </FormControl>
            <FormControl
              name="allowViewScore"
              label={<span className="text-lg font-medium">View score</span>}
            >
              <Checkbox
                name="allowViewScore"
                className="w-fit !border-none text-left"
              />
            </FormControl>
            <FormControl
              name="mixedOrder"
              label={<span className="text-lg font-medium">Mix order</span>}
            >
              <Checkbox
                name="mixedOrder"
                className="w-fit !border-none text-left"
              />
            </FormControl>
          </div>
        </Form>
        <Button
          name="Add assignment"
          disable={!problem}
          className="rounded-lg"
          onClick={handleAddExam}
        />
      </Modal>
    </div>
  );
};

export { ModalAddExam };
