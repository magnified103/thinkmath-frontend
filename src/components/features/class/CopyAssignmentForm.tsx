"use client";

import type { ClassDto } from "@/types/classes";
import { useEffect, useState } from "react";
import { copyAssignment } from "@/actions/server/assignment/copyAssignment";
import { getOwnedClasses } from "@/actions/server/classes";
import { InputSelect } from "@/components/basics/Input/InputSelect";

export const CopyAssignmentForm = ({
  assignmentId,
  currentClassId,
  onSuccess,
}: {
  assignmentId: string;
  currentClassId: string;
  onSuccess: () => void;
}) => {
  const [classes, setClasses] = useState<ClassDto[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>(currentClassId);

  useEffect(() => {
    getOwnedClasses().then((res) => {
      setClasses(res.data ? res.data.content : []);
    });
  }, []);
  return (
    <div>
      <InputSelect
        label="Select Class"
        options={classes.map(cls => ({
          value: cls.id,
          label: cls.name,
        }))}
        onChange={value => setSelectedClass((value as any).value)}
        value={selectedClass}
      />
      <button
        type="button"
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        onClick={async () => {
          try {
            await copyAssignment({
              assignmentId,
              classId: selectedClass,
            });
            onSuccess();
          } catch (error) {
            console.error("Error copying assignment:", error);
          }
        }}
      >
        Copy Assignment
      </button>
    </div>
  );
};
