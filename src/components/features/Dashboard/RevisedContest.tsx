'use client';
import type { ContestType } from '@/types/dashboard/contest';
import { format } from 'date-fns';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { getRevisedContestList } from '@/actions/server/dashboard/contest/getRevisedContest';
import { getJoinRevised } from '@/actions/server/user/getJoinRevised';
import Search from '@/assets/icons/features/search.svg';
import SearchIcon from '@/assets/icons/features/searchicon.svg';
import { TitleBar } from '@/components/basics/Layout/TittleBar';
import { ContestCard } from '@/components/users/Card/ContestCard';
import { DATE_FORMAT } from '@/constants';
import { useHeaderHeight } from '@/hooks';
import { useProfileDetailStore } from '@/stores';

type RevisedContestProp = {
  level: string;
};

function RevisedContest({ level }: RevisedContestProp) {
  const height = useHeaderHeight();
  const { user } = useProfileDetailStore();
  const [contestList, setContestList] = useState<ContestType[]>([]);
  const [joinedContests, setJoinContest] = useState<ContestType[]>([]);
  useEffect(() => {
    (async () => {
      try {
        const [contests, joinedContests] = await Promise.all([
          getRevisedContestList(level),
          getJoinRevised(level),
        ]);
        const contestListAll: ContestType[]
          = ((contests.data as any)?.content as ContestType[]) || [];
        const joinedContestListAll: ContestType[]
          = ((joinedContests.data as any)?.content as ContestType[]) || [];

        setJoinContest(joinedContestListAll);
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
  }, [level]);

  return (
    <div
      className="flex w-full flex-col items-center"
      style={{
        paddingTop: `${height}px`,
      }}
    >
      <TitleBar title="My Revised Contest" backHref="/dashboard/revised" />
      <div className="flex w-4/5">
        <div className="w-full p-4 px-20 pt-[60px]">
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
          <div className="flex w-full flex-col gap-6 py-16">
            <h2 className="border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
              Revised participated
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
              {joinedContests.map(contest => (
                <ContestCard
                  userId={user?.id || ''}
                  status="revised-joined"
                  title={contest.name}
                  endAt={format(new Date(contest.endedAt), DATE_FORMAT.HMDMY)}
                  members={contest.numberOfMembers}
                  key={contest.id}
                  banner={contest.thumbnail || ''}
                  id={contest.id}
                />
              ))}
            </div>
            <h2 className="mt-10 border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
              Revised contests
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
              {contestList.map(contest => (
                <ContestCard
                  userId={user?.id || ''}
                  status="revised"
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
      </div>
    </div>
  );
}

export { RevisedContest };
