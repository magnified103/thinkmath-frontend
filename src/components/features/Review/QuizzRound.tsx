'use client';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { Pagination } from "@/components/ui/pagination";
import { HeaderQuizzes } from './HeaderQuizzes';

const QuizzRound = () => {
  const intl = useIntl();
  const [curYear, setCurYear] = useState<number>(2025);
  const [curRound, setCurRound] = useState<number>(1);

  const years = [2025, 2024, 2023, 2022, 2021];
  const rounds = [1, 2, 3, 4, 5, 6];
  const [page, setPage] = useState<number>(1);

  return (
    <div className="w-full">
      <HeaderQuizzes title="Quizzes" onBack={() => {}} />
      <div className="flex justify-center">
        <div
          className="my-16 grid w-4/5 gap-4"
          style={{
            gridTemplateColumns: `repeat(${
              years.length + 1
            }, minmax(120px, 1fr))`,
          }}
        >
          <div className="text-center font-bold"></div>
          {years.map(year => (
            <button
              type="button"
              onClick={() => setCurYear(year)}
              key={year}
              className={`cursor-pointer rounded-3xl bg-[#D9D9D9] p-2 text-center text-3xl font-semibold text-white hover:underline ${
                curYear === year ? 'bg-amberGold' : ''
              }`}
            >
              {year}
            </button>
          ))}

          {rounds.map(round => (
            // eslint-disable-next-line react/no-missing-key
            <>
              <button
                type="button"
                className={`flex cursor-pointer items-center justify-center rounded-3xl bg-[#D9D9D9] p-3 text-center text-3xl font-medium text-white hover:underline ${
                  curRound === round ? 'bg-amberGold' : ''
                }`}
                onClick={() => setCurRound(round)}
              >
                {intl.formatMessage({ id: 'common.text.round' })}
                {round}
              </button>
              {years.map(year => (
                <div
                  key={`${round}-${year}`}
                  className="flex cursor-pointer flex-col items-center rounded-3xl bg-[#D9D9D9] p-3 text-center font-bold text-[#184E97] hover:underline"
                >
                  <span>
                    {intl.formatMessage({ id: 'common.text.round' })}
                    {round}
                  </span>
                  <span>{year}</span>
                </div>
              ))}
            </>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Pagination currentPage={page} setCurrentPage={setPage} totalPages={5} />
      </div>
    </div>
  );
};

export { QuizzRound };
