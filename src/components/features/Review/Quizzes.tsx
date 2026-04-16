'use client';
import type { Problem } from '@/types';
import type { QuizzesCard } from '@/types/quizz';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';
import { getAllProblem } from '@/actions/server/problem/getAllProblem';
import { Pagination } from "@/components/ui/pagination";
import { CardQuizzes } from './CardQuizzes';
import { HeaderQuizzes } from './HeaderQuizzes';

const Quizzes = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [currentQuizz, setCurrentQuizz] = useState<number>(1);
  const [_list, setList] = useState<Problem[]>([]);
  const listQuizz = Array.from({ length: 25 }, (_, index) => ({
    id: index + 1,
    title: 'Tìm kiếm 3 số',
    status: Math.random() < 0.5 ? 'Incomplete' : 'Completed',
    imgQuizzUrl: '/images/lesson_card_bg.png',
    videoUrl: 'đasdddsa',
  }));

  const getAllAssignment = async () => {
    const assignments: Problem[] = [];
    // TODO: SONNHH get assignment id dynamic
    const res = await getAllProblem({
      id: '428b7798-7bf9-425d-a9ce-ef8478602f07',
    });
    if (!res.data) {
      return;
    }
    assignments.push(res.data);
    setList(assignments);
  };

  useEffect(() => {
    getAllAssignment();
  }, []);

  const chunkArray = (
    array: {
      id: number;
      title: string;
      status: string;
      videoUrl: string;
    }[],
    size: number,
  ) => {
    return Array.from({ length: Math.ceil(array.length / size) }, (_, index) =>
      array.slice(index * size, index * size + size));
  };

  const chunks = chunkArray(listQuizz, 5);
  // const chunks = chunkArray(list, 5);

  return (
    <div className="w-full">
      <HeaderQuizzes title="Quizzes" onBack={() => {}} />
      {/* Select */}
      <div className="mx-auto mt-8 flex h-11 w-1/3 items-center justify-between rounded-3xl border bg-white">
        <input
          type="text"
          className="size-full rounded-[inherit] border-none px-9 text-black outline-none"
        />
        <div className="ml-2 justify-end rounded-3xl bg-amberGold px-1.5 py-1">
          <ChevronDownIcon className="size-9" />
        </div>
      </div>
      <div className="mt-8 w-full text-center text-2xl font-bold text-royalBlue">
        Math
      </div>
      {/* Body */}
      <div className="mb-20 mt-8">
        <div className="flex flex-col gap-20">
          {chunks.map(row => (
            <div key={`row-${row[0].id}`} className="flex justify-center bg-[#FFFAF0]">
              <div className="grid w-2/3 grid-cols-5 gap-4">
                {row.map(item => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => {
                      setCurrentQuizz(item.id);
                    }}
                    className="flex items-center justify-center"
                  >
                    <CardQuizzes
                      isSelect={item.id === currentQuizz}
                      item={item as unknown as QuizzesCard}
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={5} />
      </div>
    </div>
  );
};

export { Quizzes };
