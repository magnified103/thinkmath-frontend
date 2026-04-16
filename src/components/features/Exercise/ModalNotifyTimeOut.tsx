import { useRouter } from 'next/navigation';
import React from 'react';
import { Button, ModalNotify } from '@/components/basics';

type ModalNotifyTimeOutProps = {
  isOpen: boolean;
  title: string;
};

const ModalNotifyTimeOut = ({ isOpen, title }: ModalNotifyTimeOutProps) => {
  const router = useRouter();

  const onNext = () => {
    router.back();
  };

  return (
    <ModalNotify
      isOpen={isOpen}
      closeModal={onNext}
      title={title}
      centerButton={(
        <Button
          type="button"
          onClick={onNext}
          className="flex h-[38px] items-center gap-2 border text-white hover:underline hover:opacity-85"
          name="Next"
        >
        </Button>
      )}
    />
  );
};

export { ModalNotifyTimeOut };
