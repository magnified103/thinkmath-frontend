"use client";
import type { AssignmentData } from "@/types/assignment";
import { useEffect, useState } from "react";
import { getProblemByAssignment } from "@/actions/server/problem/getProblemByAssignment";
import { LoadingContainer } from "@/components/basics";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { AssignmentRoundClassCard } from "@/components/users/Card/AssignmentRoundClassCard";
import { APP_ROUTERS } from "@/constants";
import { ModalStartDailyChallenge } from "../Dashboard/ModalStartDailyChallenge";

export type ClassAssignmentRoundsPageProps = {
  classId: string;
  assignmentId: string;
};

export function ClassAssignmentRoundsPage({
  classId,
  assignmentId,
}: ClassAssignmentRoundsPageProps) {
  const [isOpen, setIsOpenModalDaily] = useState(false);
  const [assignment, setAssignment] = useState<AssignmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProblemSet, setSelectedProblemSet] = useState<{
    problemSetId: string;
    assignmentId: string;
  } | null>(null);

  useEffect(() => {
    setLoading(true);
    getProblemByAssignment(assignmentId)
      .then((res) => {
        if (res.kind === 'OK' && res.data) {
          setAssignment(res.data);
        } else {
          setAssignment(null);
        }
      })
      .catch(() => {
        setAssignment(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [assignmentId]);

  if (loading) {
    return (
      <LoadingContainer
        loading
        className="flex min-h-screen flex-col items-center gap-4"
      />
    );
  }

  const hasProblemSets = assignment?.problemSets && assignment.problemSets.length > 0;

  return (
    <div className="flex min-h-screen flex-col items-center gap-4">
      <ModalStartDailyChallenge
        isOpen={isOpen}
        closeModal={() => {
          setIsOpenModalDaily(false);
        }}
        url={`${APP_ROUTERS.EXERCISE}?problemSetId=${selectedProblemSet?.problemSetId}&assignmentId=${selectedProblemSet?.assignmentId}&classId=${classId}`}
      />
      <TitleBar title={assignment?.assignment?.name || "Assignment Rounds"} />
      <div className="flex w-3/5 flex-col gap-4 p-4">
        {hasProblemSets
          ? (
              assignment.problemSets.map(problemSet => (
                <AssignmentRoundClassCard
                  isSelect={false}
                  key={problemSet.assignmentProblemSetDto.id}
                  onClick={() => {
                    setSelectedProblemSet({
                      problemSetId: problemSet.assignmentProblemSetDto.id,
                      assignmentId: assignment.assignment.id,
                    });
                    setIsOpenModalDaily(true);
                  }}
                  roundDetail={{
                    assignmentId: assignment.assignment.id,
                    attemps: {
                      curAttempts: problemSet.numberOfAttempts,
                      limit: problemSet.submitLimit,
                    },
                    imgUrl: problemSet.assignmentProblemSetDto.image || "",
                    point: {
                      curPoint: Math.round(problemSet.highestScore) || 0,
                      maxPoint: problemSet.highestScore,
                    },
                    problemId: problemSet.assignmentProblemSetDto.id,
                    status:
                      problemSet.numberOfAttempts > 0 ? "Completed" : "Incomplete",
                    time: {
                      start: assignment.assignment.openAt,
                      end: assignment.assignment.closeAt,
                    },
                    title: problemSet.assignmentProblemSetDto.name,
                  }}
                />
              ))
            )
          : (
              <div className="flex min-h-[400px] items-center justify-center">
                <p className="text-center text-3xl font-semibold text-gray-600">
                  Data is being uploaded
                </p>
              </div>
            )}
      </div>
    </div>
  );
}
