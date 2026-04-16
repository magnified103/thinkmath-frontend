/* eslint-disable ts/no-use-before-define */
'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Type definition for arguments accepted by the useCountDown hook.
 */
type UseCountDownArguments = {
  timeout?: number;
  startAfterInit?: boolean;
};

/**
 * Default timeout value in milliseconds.
 */
const DEFAULT_TIMEOUT = 1000 * 60 * 30; // 30 minutes

/**
 * Hook to manage countdown logic.
 *
 * @param {UseCountDownArguments} options Options for the countdown, including timeout duration and whether to start after initialization.
 *
 * @returns An object containing current time left, a flag indicating if times up, and methods to control the countdown.
 */
const useCountDown = ({
  timeout = DEFAULT_TIMEOUT,
  startAfterInit = false,
}: UseCountDownArguments) => {
  // State to hold the current time left in the countdown.
  const [currTime, setCurrTime] = useState<number>(timeout);

  // Reference to the timer ID for clearing the timeout.

  const timerRef = useRef<NodeJS.Timeout | undefined>(undefined);
  // Flag to indicate if the countdown is running.
  const isRunningRef = useRef<boolean>(startAfterInit);

  /**
   * Effect hook to manage the countdown logic.
   * Updates the countdown every second and stops the countdown if the time reaches zero.
   */
  useEffect(() => {
    if (currTime <= 0) {
      stop(); // Stop the countdown if time is up.
    }

    if (isRunningRef.current) {
      countDown(currTime); // Start the countdown if not stopped.
    }

    return clearTimer; // Cleanup function to clear the timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currTime]);

  /**
   * Clears the existing timer.
   */
  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  /**
   * Counts down the remaining time.
   *
   * @param _currTime Current time left in the countdown.
   */
  const countDown = (_currTime: number) => {
    timerRef.current = setTimeout(() => {
      setCurrTime(_currTime - 1000);
    }, 1000);
  };

  /**
   * Starts the countdown.
   */
  const start = () => {
    isRunningRef.current = true;
    countDown(currTime);
  };

  /**
   * Stops the countdown.
   */
  const stop = () => {
    isRunningRef.current = false;
    clearTimer();
  };

  /**
   * Resets the countdown to its original state.
   */
  const reset = () => {
    isRunningRef.current = startAfterInit;
    timerRef.current = undefined;
    setCurrTime(timeout);
  };

  /**
   * Restarts the countdown by resetting and then starting it again.
   */
  const restart = () => {
    reset();
    start();
  };

  // Returns the current time left, a flag indicating if times up, and methods to control the countdown.
  return {
    currTime,
    isTimesUp: currTime <= 0,
    start,
    stop,
    reset,
    restart,
  };
};

/**
 * Exports the useCountDown hook for use in other components.
 */
export { useCountDown };
