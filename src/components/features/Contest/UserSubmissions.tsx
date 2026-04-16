"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getUserSubmissions } from "@/actions/server/assignment/getUserSubmissions";
import { BackButton, LoadingContainer } from "@/components/basics";
import { Pagination } from "@/components/ui/pagination";
import { SubmissionCard } from "@/components/users/Card";

export function UserSubmissions() {
  const params = useSearchParams();
  const assignmentId = params.get("assignmentId");
  const problemSetId = params.get("problemSetId");
  const userId = params.get("userId");
  const [assignment, setAssignment] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    if (assignmentId && problemSetId && userId) {
      getUserSubmissions(assignmentId, problemSetId, userId, currentPage).then(
        (res) => {
          setLoading(false);
          setTotalPage((res.data as any).totalPage);
          setAssignment((res.data as any).content);
        }
      );
    }
  }, [assignmentId, currentPage, problemSetId, userId]);

  if (!assignmentId || !problemSetId || !userId) {
    return (
      <div className="flex w-full items-center justify-center">
        <h1 className="text-3xl font-bold">No record</h1>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="flex w-full items-center justify-center">
        <h1 className="text-3xl font-bold">No record</h1>
      </div>
    );
  }

  return (
    <LoadingContainer
      loading={loading}
      className="flex flex-col items-center md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
    >
      <div className="mx-auto w-3/4">
        <BackButton />
      </div>
      {assignment.length > 0 && (
        <h1 className="mt-4 w-3/4 text-start text-3xl font-bold">
          {`${assignment[0].user.profile.familyName} ${assignment[0].user.profile.middleName} ${assignment[0].user.profile.lastName} - Submissions`}
        </h1>
      )}

      <div className="flex w-3/4 flex-col gap-8 pb-36 pt-6">
        {assignment.map(item => (
          <SubmissionCard
            key={item.id}
            title={item.problemSet.name}
            startAt={item.createdAtUTC}
            submittedAt={item.submittedAt}
            status={item.completed}
            switchTabCount={item.switchTabCount}
            id={item.id}
            score={item.score}
            totalScore={item.assignment.maxScore}
          />
        ))}
      </div>
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
    </LoadingContainer>
  );
}
