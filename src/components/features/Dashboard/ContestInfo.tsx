'use client';

import type { ContestType } from '@/types/dashboard/contest';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getContestById } from '@/actions/server/contest';
import { createEnrollment } from "@/actions/server/contest/createEnrollment";
import { getJoinedContestList } from '@/actions/server/dashboard/contest/joinedContest';
import { LoadingContainer, Modal } from '@/components/basics';
import { useProfileDetailStore } from '@/stores';
import { showError, showMessageSuccess } from "@/utils";

export type ContestInfoProps = {
  contestId: string;
};

export function ContestInfo({ contestId }: ContestInfoProps) {
  const router = useRouter();
  const { user } = useProfileDetailStore();
  const [contestInfo, setContestInfo] = useState<ContestType | null>(null);
  const [joined, setJoined] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [viewDetail, setViewDetail] = useState<boolean>(false);
  const [enroll, setEnroll] = useState(false);

  const handleJoin = () => {
    createEnrollment(user?.id || '', contestId, true, 'PENDING')
      .then(() => {
        setEnroll(false);
        showMessageSuccess('Successfully');
        window.location.reload();
      })
      .catch(() => {
        showError('Failed to join contest');
      });
  };

  useEffect(() => {
    getJoinedContestList().then((res) => {
      const joinContestList: ContestType[] = (res.data as any).content;
      setJoined(joinContestList.some(item => item.id === contestId));
    });
  }, [contestId]);

  useEffect(() => {
    getContestById(contestId).then((res) => {
      setContestInfo(res.data);
      setLoading(false);
    });
  }, [contestId]);

  return (
    <>
      <LoadingContainer loading={loading} className="flex w-full flex-col">
        <Modal
          isOpen={enroll}
          onClose={() => {
            setEnroll(false);
          }}
        >
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-xl font-bold">
              Are you sure you want to join this contest?
            </h2>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
                onClick={() => {
                  handleJoin();
                }}
              >
                Tham gia ngay
              </button>
              <button
                type="button"
                className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
                onClick={() => {
                  setEnroll(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
        <Modal
          isOpen={viewDetail}
          onClose={() => {
            setViewDetail(false);
          }}
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{contestInfo?.name || ''}</h2>
            <div className="flex items-center gap-4 overflow-y-auto">
              <p className="text-justify">{contestInfo?.description || ''}</p>
            </div>
          </div>
        </Modal>
        <div className="relative aspect-[32/9] w-full">
          <Image
            src={contestInfo?.thumbnail || '/images/default-thumbnail.png'}
            alt="Background"
            fill
            quality={100}
            className="object-cover"
            priority
          />
        </div>
        <div className="relative flex min-h-[614px] w-full flex-col justify-center md:flex-row md:items-center">
          <div className="absolute top-0 size-full bg-[#FFFAF0] [clip-path:polygon(0_0,100%_0,100%_60%,0%_100%)]"></div>
          <div className="relative flex w-full flex-col items-center gap-2 md:w-1/2">
            <div className="mt-20 w-3/4 text-justify md:mt-0">
              <h1 className="text-4xl font-bold">{contestInfo?.name || ''}</h1>
              <button
                type="button"
                className="relative right-2 line-clamp-[11] h-fit cursor-pointer rounded-lg p-1 px-2 text-justify text-base hover:bg-[#fae6c3]"
                onClick={() => {
                  setViewDetail(true);
                }}
              >
                {contestInfo?.description || ''}
              </button>
              <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-full bg-freshGreen px-6 py-1 text-2xl text-white duration-200 hover:scale-110"
                onClick={() => {
                  if (joined) {
                    router.push(`/dashboard/contest/${contestId}`);
                  } else {
                    setEnroll(true);
                  }
                }}
              >
                <span>{joined ? 'Làm bài ngay' : 'Tham gia ngay'}</span>
              </button>
            </div>
          </div>
          <div className="relative size-full  min-h-96 md:w-1/2">
            <Image
              src="/images/student.png"
              alt="Student"
              fill
              quality={100}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </LoadingContainer>
    </>
  );
}
