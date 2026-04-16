'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Card } from '@/components/users/Card';
import { useWindowWidth } from '@/hooks';
import { ModalStartDailyChallenge } from './ModalStartDailyChallenge';

const Classes = () => {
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
              router.push('/dashboard/class');
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                router.push('/dashboard/class');
              }
            }}
          >
            <Card title="My Class" cover="/images/c4.png" />
          </div>
          <div
            className="col-span-1 flex max-w-[618px] justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              router.push('/dashboard/course');
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                router.push('/dashboard/course');
              }
            }}
          >
            <Card title="My Course" cover="/images/c5.png" />
          </div>
          <div className="row-span-1 flex max-w-[618px] justify-center">
            <Card title="Public Course & Class" cover="/images/c6.png" />
          </div>
        </div>
        <ModalStartDailyChallenge
          isOpen={isOpenModalDaily}
          closeModal={handleCloseModal}
        />
      </div>
    </>
  );
};

export { Classes };
