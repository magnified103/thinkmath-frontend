'use client';
import type { ContestType } from '@/types/dashboard/contest';
import { format } from 'date-fns';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { twMerge } from 'tailwind-merge';
import { getContestByCurrentTeacherUser } from '@/actions/server/contest';
import { deleteContest } from '@/actions/server/contest/deleteContest';
import Search from '@/assets/icons/features/search.svg';
import { LoadingContainer, Modal } from '@/components/basics';
import { ManagerButton } from '@/components/basics/Button/ManageButton';
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS, DATE_FORMAT } from '@/constants';
import { showError } from '@/utils';
import { CardContest } from './CardContest';

const ListContest = () => {
  const [listContest, setListContest] = useState<ContestType[]>();
  const [selectedContest, setSelectedContest] = useState<ContestType | null>(
    null,
  );
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  const getContest = async (page: number) => {
    const res = await getContestByCurrentTeacherUser(page);
    setListContest(res.data?.content);
    setTotalPage(res.data?.totalPages || 1);
    setIsLoading(false);
  };

  useEffect(() => {
    getContest(currentPage);
  }, [currentPage]);

  const handleCreateContest = () => {
    router.push(APP_ROUTERS.TEACHER_CREATE_CONTEST);
  };

  return (
    <LoadingContainer
      loading={isLoading}
    >
      {selectedContest && (
        <Modal
          title="Warning"
          isOpen
          onClose={() => {
            setSelectedContest(null);
          }}
        >
          <p>Are you sure you want to delete this contest?</p>
          <div className="flex w-full items-center justify-end gap-2">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                setSelectedContest(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                deleteContest(selectedContest?.id)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError('Failed to delete contest');
                      setSelectedContest(null);
                      return;
                    }
                    setSelectedContest(null);
                    getContest(currentPage);
                  })
                  .catch(() => {
                    setSelectedContest(null);
                    showError('Failed to delete contest');
                  });
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
      <div
        className={twMerge(
          'flex w-full flex-col items-center justify-center gap-3',
        )}
      >
        {/* Search */}
        <div className="my-6 flex w-[90%] items-center justify-between">
          <div className="flex w-[62.5%] items-center rounded-full border bg-white px-1.5 py-1 shadow-md">
            <input className="w-[calc(100%-32px)] px-3 outline-none" />
            <Image src={Search} width={24} height={24} alt="" />
          </div>
        </div>
        {/* Tittle */}
        <div className="flex w-[90%] items-center justify-between">
          <div className="text-xl font-bold text-royalBlue ">Contest</div>
          <ManagerButton
            onClick={handleCreateContest}
            className="text-black"
            content="Create Contest"
            icon={<IoMdAdd />}
          />
        </div>
        {/* List */}
        <div className="h-px w-[90%] bg-black"></div>
        <div className="grid min-h-[calc(100vh-250px)] w-[90%] grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-10">
          {(listContest ?? []).length > 0
            ? (
                listContest?.map((item, index) => {
                  const time = {
                    start: format(item.startedAt, DATE_FORMAT.DMY),
                    end: format(item.endedAt, DATE_FORMAT.DMY),
                  };

                  return (
                    <div key={item.id} className="relative h-fit cursor-pointer">
                      <CardContest
                        contest={item}
                        leftButtonTitle="Detail"
                        rightButtonTitle="Edit"
                        time={time}
                      />
                      <button
                        type="button"
                        className="absolute -right-1 -top-1 z-50 aspect-square w-6 rounded-full bg-[#fe2e2e] text-xs font-bold text-white hover:bg-[#ff4f49]"
                        onClick={() => {
                          setSelectedContest(item);
                        }}
                      >
                        X
                      </button>
                    </div>
                  );
                })
              )
            : (
                <div>Nodata</div>
              )}
        </div>
        <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
      </div>
    </LoadingContainer>
  );
};

export { ListContest };
