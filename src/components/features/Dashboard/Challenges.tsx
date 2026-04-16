'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Card } from '@/components/users/Card';
import { APP_ROUTERS } from '@/constants';
import { useWindowWidth } from '@/hooks';
import { ModalStartDailyChallenge } from './ModalStartDailyChallenge';

const Challenges = () => {
  const router = useRouter();
  const [isOpenModalDaily, setIsOpenModalInfo] = useState<boolean>(false);
  const width = useWindowWidth();

  const handleCloseModal = () => {
    setIsOpenModalInfo(false);
  };

  return (
    <>
      <Sidebar />
      <div className="flex h-[97vh] w-full flex-col items-center justify-center p-4 py-[50px]">
        <div
          className="grid size-8/12 grid-flow-col grid-rows-2"
          style={{
            width: width < 1400 ? (width < 1040 ? '100%' : '80%') : '60%',
            gap: width < 1040 ? '20px' : '40px',
          }}
        >
          <div
            className="row-span-2 flex max-w-[618px] justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              setIsOpenModalInfo(true);
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setIsOpenModalInfo(true);
              }
            }}
          >
            <Card title="Daily Challenge" cover="/images/c1.png" />
          </div>
          <div
            className="col-span-1 flex max-w-[618px] justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              router.push('/dashboard/contest');
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                router.push('/dashboard/contest');
              }
            }}
          >
            <Card title="My Challenge" cover="/images/c2.png" />
          </div>
          <div className="row-span-1 flex max-w-[618px] justify-center">
            <Card title="Public Challenge" cover="/images/c3.png" />
          </div>
        </div>
        <ModalStartDailyChallenge
          isOpen={isOpenModalDaily}
          closeModal={handleCloseModal}
          url={APP_ROUTERS.DAILY_CHALLENGES}
        />
      </div>
    </>
  );
};

export { Challenges };
