'use client';

import type { FlipClockCountdownProps } from '@leenguyen/react-flip-clock-countdown';
import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import React, { useEffect, useMemo, useState } from 'react';

import '@leenguyen/react-flip-clock-countdown/dist/index.css';

type FlipCountDownProps = {
  countdownTarget: number;
  className?: string;
  renderMap?: [boolean, boolean, boolean, boolean] | undefined;
} & FlipClockCountdownProps;

const FlipCountDown = ({
  countdownTarget,
  className,
  ...props
}: FlipCountDownProps) => {
  const [targetTime, setTargetTime] = useState<number | null>(null);
  const [displayHour, setDisplayHour] = useState<boolean>(true);

  const handelRenderMap: [boolean, boolean, boolean, boolean] = useMemo(() => {
    return [false, displayHour, true, true];
  }, [displayHour]);
  useEffect(() => {
    setTargetTime(countdownTarget);
  }, [countdownTarget]);

  return (
    <div className={className}>
      {!!countdownTarget && targetTime !== null && (
        <FlipClockCountdown
          stopOnHiddenVisibility
          spacing={{ clock: 4, digitBlock: 1 }}
          renderMap={handelRenderMap}
          digitBlockStyle={{
            backgroundColor: 'linear-gradient(90deg, #FFBD00, #ED7800)',
            color: 'white',
            fontWeight: '700',
            fontSize: '25px',
            height: '40px',
            width: '29px',
            aspectRatio: 0.75,
            border: '2px solid #008A21',
            ...props.digitBlockStyle,
          }}
          onTick={(data) => {
            const { timeDelta } = data;
            if (timeDelta.hours === 0) {
              setDisplayHour(false);
            } else {
              setDisplayHour(true);
            }
          }}
          separatorStyle={{
            color: 'red',
            size: '4px',
            ...props.separatorStyle,
          }}
          {...props}
          to={targetTime}
        />
      )}
    </div>
  );
};

export { FlipCountDown };
