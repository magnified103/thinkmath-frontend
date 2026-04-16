import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useIntl } from 'react-intl';
import { mascot } from '@/assets/icons/svgMascot';

import { svgDecorate } from '@/assets/icons/svgsDecorate';
import { Modal } from '@/components/basics';

type ModalStartDailyChallengeProps = {
  isOpen: boolean;
  closeModal: () => void;
  url?: string;
};

const ModalStartDailyChallenge = ({
  isOpen,
  closeModal,
  url,
}: ModalStartDailyChallengeProps) => {
  const intl = useIntl();
  const router = useRouter();
  const onStart = () => {
    // router.push(APP_ROUTERS.DAILY_CHALLENGES);
    router.push(url ?? '');
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        containerClassName="w-[40vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="p-0 max-h-[80vh] max-md:max-h-[70vh] md:w-full"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] text-center m-auto "
      >
        <div className="relative flex min-h-[300px] flex-col">
          <div className="absolute inset-0 flex -translate-y-1/2 items-center justify-center">
            <div>
              <Image
                src={svgDecorate.A_LETTER}
                width={86}
                height={100}
                alt=""
              />
            </div>
            <div>
              <Image src={mascot.HAPPY} width={286} height={338} alt="" />
            </div>
            <div className="flex flex-col gap-1">
              <Image
                src={svgDecorate.MAGNIFYING_GLASS}
                width={68}
                height={110}
                alt=""
              />
              <Image src={svgDecorate.PENCIL} width={76} height={45} alt="" />
            </div>
          </div>
          <span className="absolute bottom-14 m-auto w-full px-5 text-center text-2xl font-bold">
            {intl.formatMessage({
              id: 'lesson.text.are_you_ready',
            })}
          </span>

          <div className="absolute bottom-0 flex w-full items-center justify-between rounded-b-2xl bg-amberGold px-10 py-3 font-bold">
            <button
              type="button"
              onClick={closeModal}
              className="flex items-center gap-2 hover:opacity-85"
            >
              <ChevronLeftIcon className="size-5" strokeWidth={3.5} />
              <span>{intl.formatMessage({ id: 'common.button.cancel' })}</span>
            </button>
            <button
              type="button"
              onClick={onStart}
              className="flex items-center gap-2 hover:underline hover:opacity-85"
            >
              <span>{intl.formatMessage({ id: 'common.button.start' })}</span>
              <ChevronRightIcon className="size-5" strokeWidth={3.5} />
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export { ModalStartDailyChallenge };
