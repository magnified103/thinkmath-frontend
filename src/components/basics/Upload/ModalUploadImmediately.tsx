"use client";
import type { ProblemInfo } from "@/types";
import React, { useState } from "react";
import { updateProblem } from "@/actions/server/problem";
import { importMemberClass } from "@/actions/server/teachers/importMemberClass";
import {
  upload,
  uploadMemberList,
  uploadProblemsInAssignment,
  uploadQuestion,
} from "@/actions/server/upload/upload";
import { showError } from "@/utils";
import { Modal } from "../Modal";
import { Upload } from "./Upload";

type ModalUploadImmediatelyProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  folderName?: string;
  problemId?: string;
  assignmentId?: string;
  examData?: any;
  problem?: ProblemInfo;
  contestId?: string;
  classId?: string;
  type?: string;
  setResult: React.Dispatch<
    | React.SetStateAction<{
      name: string;
      url: string;
    }>
    | any
  >;
};

const ModalUploadImmediately = ({
  isOpen,
  onClose,
  title,
  setResult,
  problemId,
  contestId,
  assignmentId,
  examData,
  classId,
  problem,
  type = ".jpeg, .jpg, .png",
  folderName = "question-metadata",
}: ModalUploadImmediatelyProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [warning, setWarning] = useState<{
    status: boolean;
    files?: File[];
  }>({
    status: false,
  });

  const handleOnChangeFile = async (files?: File[]) => {
    setLoading(true);
    const file = files?.[0] || null;
    if (!file) {
      return;
    }

    let data;
    if (folderName === "upload-question") {
      if (!problem || problemId === undefined) {
        return;
      }

      updateProblem(problemId || "", {
        name: problem.name,
        level: problem.level,
        isPublic: problem.isPublic,
        questionsInProblem: [],
      });

      const res = await uploadQuestion({
        file,
        folderName,
        problemsId: problemId,
      });

      console.log(res);
      if (res.data?.success === false) {
        setLoading(false);
        showError((res.data as any)?.error);
        return;
      }

      data = res.data?.data;
    } else if (folderName === "upload-member-contest") {
      if (!contestId || contestId === undefined) {
        return;
      }
      const res = await uploadMemberList({
        file,
        folderName,
        contestId,
      });

      if (res.data?.success === false) {
        setLoading(false);
        showError((res.data as any)?.error);
        return;
      }

      data = {
        url: res.data?.data ?? "",
        name: file.name,
      };
    } else if (folderName === "upload-member-class") {
      if (!classId || classId === undefined) {
        return;
      }
      const res = await importMemberClass(classId, file);
      if (res.data?.success === false) {
        setLoading(false);
        showError((res.data as any)?.error);
        return;
      }

      data = res.data;
    } else if (folderName === "assigment-upload") {
      if (!assignmentId || assignmentId === undefined || !examData) {
        return;
      }

      const res = await uploadProblemsInAssignment(
        file,
        assignmentId,
        examData.level,
        examData.duration,
        examData.submitLimit
      );
      if (res.data?.success === false) {
        setLoading(false);
        showError((res.data as any)?.error);
        return;
      }
      data = res.data;
    } else {
      const res = await upload({
        folderName,
        file,
      });
      data = {
        url: res.data?.data ?? "",
        name: file.name,
      };
    }

    setResult(data);
    setLoading(false);
  };

  return (
    <>
      <Modal
        isOpen={warning.status}
        onClose={() => setWarning({ status: false })}
        title="Warning"
        titleClassName="text-2xl font-bold"
      >
        <div>
          <div className="text-lg font-semibold">
            {folderName === "upload-question"
              ? "Overwrite all questions in this problem?"
              : "Are you sure you want to complete this action?"}
          </div>
          <div className="mb-4 text-gray-600">
            {folderName === "upload-question"
              ? "This will overwrite all current questions in this problem."
              : "This will overwrite all current member list in this contest."}
          </div>
          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="rounded-md bg-amberGold p-2 px-3 text-black"
              onClick={() => setWarning({ status: false })}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-md bg-amberGold p-2 px-3 text-black"
              onClick={() => {
                handleOnChangeFile(warning.files);
                setWarning({ status: false });
              }}
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        titleClassName="text-2xl font-semibold px-6 py-3"
        containerClassName="w-[70vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="max-h-[80vh] max-md:max-h-[70vh] md:w-full p-0"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] overflow-auto text-center m-auto p-6 pt-0"
        loading={loading}
        hasSeparate
        title={title}
      >
        <Upload
          accept={type}
          className="h-full border-none"
          onChange={files =>
            folderName === "upload-question" ||
            folderName === "upload-member-contest"
              ? setWarning({
                  status: true,
                  files,
                })
              : handleOnChangeFile(files)}
        />
      </Modal>
    </>
  );
};

export { ModalUploadImmediately };
