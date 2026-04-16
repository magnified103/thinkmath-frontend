'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { SessionInvalidatedModal } from '@/components/basics/Modal/SessionInvalidatedModal';
import { useSessionInvalidationStore } from '@/stores';

const SESSION_EXPIRED_MESSAGE = 'Session expired';
const SESSION_INVALIDATED_MESSAGE = 'Session invalidated';

type SessionInvalidationProviderProps = {
  children: ReactNode;
};

const SessionInvalidationProvider = ({ children }: SessionInvalidationProviderProps) => {
  const { isSessionInvalidated, setSessionInvalidated } = useSessionInvalidationStore();

  useEffect(() => {
    // Intercept fetch globally to detect session invalidation
    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const response = await originalFetch(...args);

      // Clone response to read body without consuming it
      if (response.status === 401) {
        const clonedResponse = response.clone();
        try {
          const data = await clonedResponse.json();
          if (
            data?.message?.includes(SESSION_EXPIRED_MESSAGE) ||
            data?.message?.includes(SESSION_INVALIDATED_MESSAGE)
          ) {
            setSessionInvalidated(true);
          }
        } catch {
          // Response is not JSON, ignore
        }
      }

      return response;
    };

    // Cleanup: restore original fetch on unmount
    return () => {
      window.fetch = originalFetch;
    };
  }, [setSessionInvalidated]);

  const handleCloseModal = () => {
    setSessionInvalidated(false);
  };

  return (
    <>
      {children}
      <SessionInvalidatedModal
        isOpen={isSessionInvalidated}
        onClose={handleCloseModal}
      />
    </>
  );
};

SessionInvalidationProvider.displayName = 'SessionInvalidationProvider';

export { SessionInvalidationProvider };
