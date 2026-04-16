'use client';
import type { AssignmentDetail } from '@/actions/server/assignment/getAssignmentsByContest';
import type { ContestType } from '@/types/dashboard/contest';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { GoArrowRight } from 'react-icons/go';
import { IoMdAdd } from 'react-icons/io';
import { getAssignmentsByContest } from '@/actions/server/assignment';
import { getContestById } from '@/actions/server/contest';
import { LoadingContainer, ManagerButton } from '@/components/basics';
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS } from '@/constants';
import { DropdownContest } from './DropdownContest';

type ContestTeacherProps = {
  id?: string;
};

const ContestTeacher = ({ id = '' }: ContestTeacherProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [contest, setContest] = useState<ContestType>();
  const [assignment, setAssignment] = useState<AssignmentDetail[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const getContest = useCallback(async () => {
    const res = await getContestById(id);
    if (!res.data) {
      return;
    }
    setContest(res.data);
  }, [id]);

  const getAssignmentsContest = useCallback(async (contestId: string, page: number) => {
    const res = await getAssignmentsByContest(contestId, page);
    if (!res.data?.content) {
      return;
    }
    setAssignment(res.data?.content);
    setTotalPage((res.data as any)?.totalPages);
  }, []);

  useEffect(() => {
    getContest();
    getAssignmentsContest(id, currentPage);
    setIsLoading(false);
  }, [currentPage, id, getContest, getAssignmentsContest]);

  const renderNodata = () => {
    return (
      <div className="flex items-center justify-between border bg-[#F6F6F6] text-[#7F7F7F]">
        <button
          type="button"
          className="flex cursor-default items-center gap-1 px-3"
        >
          <ChevronDownIcon className="size-5" strokeWidth={2} />

          <span className="text-xl font-semibold">No assignment.</span>
        </button>
        <div className="flex items-center gap-2">
          <IoMdAdd className="size-10" />
          <BiDotsVerticalRounded size={24} onClick={() => {}} />
        </div>
      </div>
    );
  };

  const handleCreate = () => {
    router.push(`${pathname}/create-round`);
  };

  return (
    <LoadingContainer
      loading={isLoading}
      className="md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
    >
      <div className="flex flex-col items-center">
        <div className="mx-auto mt-8 flex min-h-[calc(100vh-260px)] w-[90%] justify-between">
          <div className="w-3/5">
            <span className="text-3xl font-bold">{contest?.name ?? ''}</span>
            <div className="my-2 h-px w-full bg-black" />
            <div className="flex w-full flex-col gap-4">
              {assignment.length > 0
                ? assignment.map((item) => {
                    const assignmentId = item.assignment.id;
                    return (
                      <DropdownContest
                        key={assignmentId}
                        data={item}
                        contestId={id}
                      />
                    );
                  })
                : renderNodata()}
            </div>
          </div>
          <div className="mt-11 flex w-1/5 min-w-fit flex-col gap-3">
            <ManagerButton
              onClick={handleCreate}
              className="h-14 w-full text-xl"
              content="Create new round"
              icon={<IoMdAdd className="size-10" />}
              iconClassName="size-10"
            />
            <ManagerButton
              className="h-14 w-full text-xl"
              content="Contestant List"
              icon={<GoArrowRight className="size-8" />}
              iconClassName="size-10"
              onClick={() =>
                router.push(`/dashboard/teacher/contest/${id}/participants`)}
            />
            <ManagerButton
              className="h-14 w-full text-xl"
              content="Edit Contest"
              onClick={() =>
                router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/edit/${id}`)}
              icon={<GoArrowRight className="size-8" />}
              iconClassName="size-10"
            />
          </div>
        </div>
      </div>
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
    </LoadingContainer>
  );
};

export { ContestTeacher };
