'use client';
import type { StatusQuizzType } from '@/types/quizz';
import React, { useState } from 'react';
import { Pagination } from "@/components/ui/pagination";
import { CardRoundDetail } from './CardRoundDetail';
import { HeaderQuizzes } from './HeaderQuizzes';

const RoundDetail = () => {
  const [page, setPage] = useState<number>(1);

  const [curRound, setCurRound] = useState<number>(1);
  const listRound = Array.from({ length: 10 }, (_, index) => ({
    id: index,
    imgUrl: 'images/cover.png',
    status: Math.random() < 0.5 ? 'Incomplete' : 'Completed',
    title: 'Tìm số lớn nhất trong tập hợp số từ 1 - 100 ',
    difficultyLevel: 51,
    point: 95,
    time: {
      start: '10:30/06-Dec-2026',
      end: '11:30/06-Dec-2026',
    },
  }));
  return (
    <div className="w-full">
      <HeaderQuizzes title="Quizzes" onBack={() => {}} />
      <div className="flex flex-col items-center ">
        <div className="my-12 flex w-2/3 flex-col gap-6">
          {listRound.map(item => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCurRound(item.id)}
            >
              <CardRoundDetail
                roundDetail={{
                  ...item,
                  status: item.status as StatusQuizzType,
                  remainingAttempts: 1,
                  point: {
                    curPoint: item.point,
                    maxPoint: 100,
                  },
                }}
                isSelect={curRound === item.id}
              />
            </button>
          ))}
        </div>

        <Pagination currentPage={page} setCurrentPage={setPage} totalPages={2} />
      </div>
    </div>
  );
};

export { RoundDetail };
