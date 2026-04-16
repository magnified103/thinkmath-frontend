'use client';
import type { RankingType } from '@/types/dashboard';
import { format } from 'date-fns';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from "react";
import { IoIosArrowBack } from 'react-icons/io';
import First from '@/assets/icons/features/1st.svg';
import Second from '@/assets/icons/features/2nd.svg';
import Third from '@/assets/icons/features/3rd.svg';
import Account from '@/assets/icons/features/account.svg';
import Class from '@/assets/icons/features/class1.svg';
import School from '@/assets/icons/features/school.svg';
import { Pagination } from "@/components/ui/pagination";
import { DATE_FORMAT } from '@/constants';

type Props = {
  data: RankingType[];
  setCurrentPage?: React.Dispatch<React.SetStateAction<number>>;
  totalPage?: number;
  currentPage?: number;
  itemSize?: number;
};

function Ranking({
  data,
  totalPage,
  currentPage,
  setCurrentPage,
  itemSize,
}: Props) {
  const router = useRouter();

  return (
    <div className="flex w-full flex-col">
      <div className="h-80 w-full bg-[#E1A200]">
        <div className="flex size-full place-content-center items-center bg-[url('/background.png')] px-4">
          <div className="relative flex h-full w-4/5 justify-center gap-6">
            <div className="absolute left-0 z-10 py-10">
              <button
                type="button"
                className="flex items-center rounded-full bg-[#E1A200] px-4 py-2 text-3xl hover:underline"
                onClick={() => router.back()}
              >
                <IoIosArrowBack />
                Back
              </button>
            </div>
            <div className="flex h-full w-10/12 justify-center">
              <div className="relative h-full w-80 min-w-80">
                <Image src="/images/ranking.png" alt="" fill sizes="100vw" />
              </div>
              <div className="z-10 flex h-full w-1/2 flex-col items-end justify-center gap-4">
                <h2 className="text-4xl font-bold text-white">LEADERBOARD</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-center bg-[#2EC5FE] p-2">
        <div className="flex w-4/5 items-center justify-center">
          <div className="flex w-4/5 items-center gap-10 text-white">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image src={Account} width={15} height={15} alt="" />
              Personal
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image src={Class} width={15} height={15} alt="" />
              Classes
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image
                src={School}
                width={15}
                height={15}
                alt=""
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
              Schools
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mb-10 mt-5 w-4/5 overflow-x-auto rounded-lg py-2">
        <div className="grid min-w-full grid-cols-5 p-2 text-left text-sm font-bold">
          <div className="px-4 py-1">Rank</div>
          <div className="px-4 py-1">Fullname</div>
          <div className="px-5 py-1">School</div>
          <div className="px-4 py-1">Score</div>
          <div className="px-4 py-1">Date</div>
        </div>

        <div className="grid min-w-full gap-3 divide-y">
          {data.length > 0
          && data.map((item, index) => {
            let rank = index + 1;
            if (
              totalPage
              && currentPage
              && itemSize
              && totalPage > 1
              && currentPage > 1
            ) {
              rank = (currentPage - 1) * 10 + index + 1;
            }
            return (
              <div
                key={crypto.randomUUID()}
                className="grid grid-cols-5 items-center rounded-full border border-gray-300 text-sm"
                style={{
                  background:
                      (rank === 1
                        && 'linear-gradient(90deg, #FFD700 0%, #F9C234 100%)')
                      || (rank === 2
                        && 'linear-gradient(90deg, #C0C0C0 0%, #C0C0C0 100%)')
                      || (rank === 3
                        && 'linear-gradient(90deg, #F1DAB9 0%, #B18644 100%)')
                      || 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%)',
                  boxShadow:
                      rank > 3 ? '0px 1px 0px rgba(0, 0, 0, 0.25)' : 'none',
                }}
              >
                <div
                  className="flex items-center text-xl font-bold text-[#3F3C8B]"
                  style={{
                    paddingLeft: rank <= 3 ? '10px' : '20px',
                  }}
                >
                  {rank === 1
                    ? (
                        <Image
                          src={First}
                          width={36}
                          height={36}
                          alt="1st"
                          style={{
                            maxWidth: '100%',
                            height: 'auto',
                          }}
                        />
                      )
                    : rank === 2
                      ? (
                          <Image
                            src={Second}
                            width={36}
                            height={36}
                            alt="2nd"
                            style={{
                              maxWidth: '100%',
                              height: 'auto',
                            }}
                          />
                        )
                      : rank === 3
                        ? (
                            <Image
                              src={Third}
                              width={36}
                              height={36}
                              alt="3rd"
                              style={{
                                maxWidth: '100%',
                                height: 'auto',
                              }}
                            />
                          )
                        : (
                            rank
                          )}
                </div>
                <div className="px-4 py-1">
                  {item.member && item.member.profile
                    ? `${item.member.profile.familyName || ''} ${
                      item.member.profile.middleName || ''
                    } ${item.member.profile.lastName || ''}`
                    : item.user
                      && item.user.profile
                      && `${item.user.profile.familyName || ''} ${
                        item.user.profile.middleName || ''
                      } ${item.user.profile.lastName || ''}`}
                </div>
                <div className="truncate px-5 py-1">
                  {item.member && item.member.profile
                    ? item.member.profile.school
                    : item.user
                      && item.user.profile
                      && item.user.profile.school}
                </div>
                <div className="px-4 py-1">{item.score}</div>
                <div className="px-4 py-1">
                  {format(
                    new Date(),
                    `${DATE_FORMAT.HM} - ${DATE_FORMAT.DMY}`,
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {totalPage && currentPage && setCurrentPage && (
        <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
      )}
    </div>
  );
}

export { Ranking };
