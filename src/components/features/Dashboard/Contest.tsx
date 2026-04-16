'use client';
import type { ContestType } from '@/types/dashboard/contest';
import { format } from 'date-fns';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { getPublicContestList } from '@/actions/server/dashboard/contest';
import { getJoinedContestList } from '@/actions/server/dashboard/contest/joinedContest';
import Search from '@/assets/icons/features/search.svg';
import SearchIcon from '@/assets/icons/features/searchicon.svg';
import { ContestCard } from '@/components/users/Card/ContestCard';
import { DATE_FORMAT } from '@/constants';
import { useProfileDetailStore } from '@/stores';

function Contest() {
  const { user } = useProfileDetailStore();
  const [contestList, setContestList] = useState<ContestType[]>([]);
  const [joinedContestList, setJoinedContestList] = useState<ContestType[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [contests, joinedContests] = await Promise.all([
          getPublicContestList(),
          getJoinedContestList(),
        ]);
        const contestListAll: ContestType[]
          = ((contests.data as any)?.content as ContestType[]) || [];
        const joinedContestListAll: ContestType[]
          = ((joinedContests.data as any)?.content as ContestType[]) || [];
        setJoinedContestList(joinedContestListAll);
        const filterContestList = contestListAll.filter((contest) => {
          return !joinedContestListAll.some((joinedContest) => {
            return joinedContest.id === contest.id;
          });
        });
        setContestList(filterContestList);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  return (
    <div className="w-full p-4 px-20 pt-[40px]">
      <div className="relative flex w-full items-center gap-10 pt-6">
        <div className="absolute left-1/2 flex w-1/2 -translate-x-1/2 items-center rounded-full bg-[#FCE389]">
          <Image
            src={SearchIcon}
            className="absolute bottom-0"
            width={110}
            height={110}
            alt=""
          />
          <input
            type="text"
            className="ml-32 w-full border-none bg-transparent text-xl outline-none focus:ring-0"
          />
          <button type="button" className="mr-6">
            <Image src={Search} width={38} height={38} alt="" />
          </button>
        </div>
        <div className="ml-auto flex w-1/6 rounded-3xl border text-xs">
          <div className="flex w-1/2 flex-col items-center justify-center rounded-l-3xl p-1.5">
            <span>
              <b>Proficient</b>
            </span>
            <span>
              <b>80%</b>
            </span>
          </div>
          <div className="flex w-1/2 flex-col items-center rounded-r-3xl bg-royalBlue p-1.5 text-white">
            <span>
              <b>High score</b>
            </span>
            <div className="flex items-center">
              <FaStar size={14} />
              <FaStar size={14} />
              <FaStar size={14} />
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-6 pb-20 pt-12">
        <h2 className="border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
          Contests participated
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
          {joinedContestList.map(contest => (
            <ContestCard
              userId={user?.id || ''}
              status="joined"
              title={contest.name}
              endAt={format(new Date(contest.endedAt), DATE_FORMAT.HMDMY)}
              members={contest.numberOfMembers}
              banner={contest.thumbnail || ''}
              key={contest.id}
              id={contest.id}
            />
          ))}
        </div>

        <h2 className="mt-5 border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
          Other contests
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
          {contestList.map(contest => (
            <ContestCard
              userId={user?.id || ''}
              status="not-joined"
              title={contest.name}
              endAt={format(new Date(contest.endedAt), DATE_FORMAT.HMDMY)}
              members={contest.numberOfMembers}
              banner={contest.thumbnail || ''}
              key={contest.id}
              id={contest.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export { Contest };
