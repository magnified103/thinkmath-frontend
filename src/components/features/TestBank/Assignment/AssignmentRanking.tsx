'use client';
import type { RankParticipants } from '@/actions/server/assignment/getAssignmentDetailRank';
import type { AssignmentProblemDetail } from '@/actions/server/assignment/getAssignmentDetailTeacher';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getAssignmentDetailRank,
  getAssignmentDetailTeacher,
} from '@/actions/server/assignment';
import Search from '@/assets/icons/features/search.svg';
import { LoadingContainer } from '@/components/basics';
import { Table } from '@/components/basics/Table';
import { Pagination } from "@/components/ui/pagination";

const AssignmentRanking = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [listRank, setListRank] = useState<RankParticipants[]>([]);
  const [searchParticipant, setSearchParticipant] = useState<string>('');
  const params = useSearchParams();
  const [problemSets, setProblemSets] = useState<AssignmentProblemDetail[]>([]);
  const assignmentId = params.get('assignmentId');
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const getRankInAssignment = useCallback(async (page: number) => {
    if (!assignmentId) {
      return;
    }
    const res = await getAssignmentDetailRank(assignmentId, page);
    const resDetailProblem = await getAssignmentDetailTeacher(assignmentId);
    setProblemSets(resDetailProblem?.data?.problemSets ?? []);
    setListRank(res?.data?.data ?? []);
    setIsLoading(false);
    setTotalPage((res?.data as any)?.totalPages ?? 0);
  }, [assignmentId]);

  useEffect(() => {
    getRankInAssignment(currentPage);
  }, [currentPage, getRankInAssignment]);

  const problemSetsData = useMemo(() => {
    return problemSets.map(item => ({
      name: item.problemSetDto.name,
      scorePercent: item.scorePercent,
    }));
  }, [problemSets]);

  const handleDataBeforeUse = useCallback((item: RankParticipants) => {
    // Create an object with all quizzes initially empty
    const result = problemSetsData.reduce((obj, ps) => {
      const key = `${ps.name} (${ps.scorePercent}%)`;
      obj[key] = '';
      return obj;
    }, {} as Record<string, string>);

    result.total = '';

    if (item.quiz.length > 0) {
      const quizMap = new Map(item.quiz.map(q => [q.id, q.name]));

      // Create map from quiz name to scorePercent
      const scorePercentMap = new Map(
        problemSetsData.map(ps => [ps.name, ps.scorePercent]),
      );

      // Calculate the total score of each quiz
      const scoreMap = item.attempts.reduce((acc, { quizId, score }) => {
        const quizName = quizMap.get(quizId);
        if (quizName) {
          acc[quizName] = (acc[quizName] || 0) + score;
        }
        return acc;
      }, {} as Record<string, number>);

      // Create a data object with a key like "quizName (score%)" => totalScore
      const data = Object.fromEntries(
        Object.entries(scoreMap).map(([quizName, totalScore]) => {
          const scorePercent = scorePercentMap.get(quizName) || 0;
          return [`${quizName} (${scorePercent}%)`, totalScore];
        }),
      );

      // Reassign result with full key from problemSetsData
      for (const ps of problemSetsData) {
        const key = `${ps.name} (${ps.scorePercent}%)`;
        result[key] = data[key] !== undefined ? data[key].toString() : '';
      }

      // Calculate the total score multiplied by the percentage
      result.total = Object.entries(data)
        .reduce((sum, [key, totalScore]) => {
          const match = key.match(/^(.*) \((\d+(?:\.\d*)?)%\)$/);
          if (!match) {
            return sum;
          }
          const scorePercent = Number.parseFloat(match[2]) || 0;
          return sum + (Number(totalScore) * scorePercent) / 100;
        }, 0)
        .toFixed(1);
    }

    return {
      'Full Name': `${item.userProfile.familyName} ${item.userProfile.middleName} ${item.userProfile.lastName}`,
      ...result,
    };
  }, [problemSetsData]);

  const filteredListRank = useMemo(() => {
    // Calculate total for each item
    const withTotal = listRank.map((item) => {
      const dataRow = handleDataBeforeUse(item) as unknown as { total: string };
      return {
        ...item,
        total: Number(dataRow.total),
      };
    });

    // Sort descending by total
    const sorted = withTotal.sort((a, b) => b.total - a.total);

    // Assign originalIndex according to position after sorting
    const withOriginalIndex = sorted.map((item, index) => ({
      ...item,
      originalIndex: index + 1,
    }));

    // Filter by username
    return withOriginalIndex.filter((item) => {
      const fullName = `${item.userProfile.familyName} ${item.userProfile.middleName} ${item.userProfile.lastName}`;
      return fullName.toLowerCase().includes(searchParticipant.toLowerCase());
    });
  }, [listRank, searchParticipant, handleDataBeforeUse]);

  return (
    <LoadingContainer loading={isLoading}>
      <div className="mt-8 flex flex-col items-center">
        <span className="w-[90%] text-3xl font-bold">Ranking</span>
        <div className="my-2 mb-10 h-px w-[90%] bg-black" />
        <div className="flex w-[62.5%] items-center rounded-full border bg-white px-2.5 py-1 shadow-md">
          <input
            className="h-10 w-[calc(100%-32px)] px-3 outline-none"
            placeholder="Search by name..."
            value={searchParticipant}
            onChange={e => setSearchParticipant(e.target.value)}
          />
          <Image src={Search} width={24} height={24} alt="" />
        </div>
        <div className="mx-auto mt-8 flex w-[90%] justify-between">
          {filteredListRank.length > 0
            ? (
                <Table
                  className="w-full"
                  data={filteredListRank.map((item) => {
                    const dataRow = handleDataBeforeUse(item);
                    return {
                      Index: item.originalIndex,
                      ...dataRow,
                    };
                  })}
                />
              )
            : (
                <p>No participants found.</p>
              )}
        </div>
      </div>
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
    </LoadingContainer>
  );
};

export { AssignmentRanking };
