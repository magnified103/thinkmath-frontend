'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { getContestById } from '@/actions/server/contest';
import { getAssignmentByContestSimple } from '@/actions/server/dashboard/contest/getAssignmentByContestSimple';
import { getAssignmentsAndProblemSetsByContest } from '@/actions/server/dashboard/contest/getAssignmentsAndProblemSetsByContest';
import { TitleBar } from '@/components/basics/Layout/TittleBar';
/**
 * LƯU Ý
 * Chua có type chuẩn chỉnh vì code gấp nên sáng mai sẽ bổ sung type sau
 */
import { RevisedCard } from '@/components/users/Card/RevisedCard';
import { APP_ROUTERS } from '@/constants';
import { useHeaderHeight } from '@/hooks';
import { showError } from '@/utils';

type RevisedRoundsProp = {
  contestId: string;
};

function RevisedRounds({ contestId }: RevisedRoundsProp) {
  const router = useRouter();
  const height = useHeaderHeight();
  // để tạm sau update type
  const [currentAssignment, setCurrentAssignment] = useState<any>();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [contestInfo, setContestInfo] = useState<any>();
  const [promblems, setProblems] = useState<any[]>([]);
  // để tạm any mai update sau

  useEffect(() => {
    getContestById(contestId)
      .then((res) => {
        setContestInfo(res.data as any);
      })
      .catch(() => {
        showError('No data');
      });
    getAssignmentByContestSimple(contestId)
      .then((res) => {
        setAssignments(res.data as any);
        setCurrentAssignment((res.data as any)[0]);
        getAssignmentsAndProblemSetsByContest(
          (res.data as any)[0].id || '',
        ).then((res) => {
          setProblems(res.data as any);
        });
      })
      .catch(() => {
        showError('No data');
      });
  }, [contestId]);

  if (!contestInfo) {
    return <></>;
  }

  return (
    <div
      className="flex w-full flex-col items-center"
      style={{
        paddingTop: `${height}px`,
      }}
    >
      <TitleBar
        title={contestInfo.name}
        backHref={`/dashboard/revised/${contestInfo.levels[0]}`}
      />
      <div className="flex w-11/12">
        <div className="flex w-full justify-center">
          <div className="mt-16 flex w-fit flex-col gap-4">
            <div className="relative flex w-fit items-center rounded-full border border-[#00000080] px-4 text-[18px] font-bold">
              <span>Basic</span>
              <span
                className="translate-x-4 rounded-full bg-[#E2E9FA] p-1 px-4 text-[#3F3C8B]"
                style={{
                  width: 'fit-content',
                }}
              >
                Change
              </span>
            </div>
            <div>
              {assignments.length > 0
              && assignments?.map(data => (
                <div key={data.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      getAssignmentsAndProblemSetsByContest(
                        data.id || '',
                      ).then((res) => {
                        setProblems(res.data as any);
                      });
                      setCurrentAssignment(data || '');
                    }}
                    className="flex items-center p-2 text-base font-bold"
                    style={{
                      borderColor:
                          data.id === currentAssignment.id
                            ? '#3F3C8B'
                            : '#D9D9D9',
                      borderLeftWidth:
                          data.id === currentAssignment.id ? '7px' : '4px',
                      borderLeftStyle: 'solid',
                    }}
                  >
                    <span>{data.name}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex w-[74%] flex-col items-center p-4 px-20 pt-[60px]">
            <div className="flex w-full flex-col gap-4 pb-20 pt-10">
              {promblems.length > 0
              && promblems[0]?.problemSets?.map((data: any) => (
                <RevisedCard
                  key={data.assignmentProblemSetDto.id}
                  roundDetail={{
                    title: data.assignmentProblemSetDto.name,
                    point: {
                      curPoint: Math.ceil(
                        (data.scorePercent / 100) * data.highestScore,
                      ),
                      maxPoint: data.highestScore,
                    },
                    time: {
                      start: promblems[0]?.assignment.openAt as string,
                      end: promblems[0]?.assignment.closeAt as string,
                    },
                    imgUrl: '/images/cover.png',
                    attemps: {
                      curAttempts: data.numberOfAttempts,
                      limit: data.submitLimit,
                    },
                    status:
                        data.numberOfAttempts > 0 ? 'Completed' : 'Incomplete',
                    assignmentId: currentAssignment.id,
                    problemId: data.assignmentProblemSetDto.id,
                  }}
                  onClick={() => {
                    router.push(
                      `${APP_ROUTERS.EXERCISE}/?problemSetId=${data.assignmentProblemSetDto.id}&assignmentId=${currentAssignment.id}&contestId=${contestId}&revised=true`,
                    );
                  }}
                  isSelect={false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { RevisedRounds };
