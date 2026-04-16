'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Modal } from '@/components/basics';
import { APP_ROUTERS } from '@/constants';

const COUNTDOWN_SECONDS = 5;

type SessionInvalidatedModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SessionInvalidatedModal = ({ isOpen, onClose }: SessionInvalidatedModalProps) => {
  const intl = useIntl();
  const router = useRouter();
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

  const handleGoToLogin = useCallback(() => {
    onClose();
    router.push(APP_ROUTERS.AUTH);
  }, [onClose, router]);

  // Reset countdown when modal opens
  useEffect(() => {
    if (isOpen) {
      setCountdown(COUNTDOWN_SECONDS);
    }
  }, [isOpen]);

  // Countdown timer and auto-redirect
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (countdown === 0) {
      handleGoToLogin();
      return;
    }

    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, countdown, handleGoToLogin]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {}}
      maskCloseable={false}
      allowExit={false}
      containerClassName="w-[90vw] max-w-[450px]"
      dialogPanelClassName="p-6"
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-orange-100">
          <svg
            className="size-8 text-orange-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
          {intl.formatMessage({ id: 'session.invalidated.title' })}
        </h3>

        <p className="mb-6 text-gray-600 dark:text-gray-300">
          {intl.formatMessage({ id: 'session.invalidated.message' })}
        </p>

        <button
          type="button"
          onClick={handleGoToLogin}
          className="w-full rounded-lg bg-orange-600 px-5 py-3 text-center text-sm font-medium text-white hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          {`${intl.formatMessage({ id: 'session.invalidated.button' })} (${countdown})`}
        </button>
      </div>
    </Modal>
  );
};

SessionInvalidatedModal.displayName = 'SessionInvalidatedModal';

export { SessionInvalidatedModal };
