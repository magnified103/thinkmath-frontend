import { useCallback, useEffect, useState } from 'react';

export type ContestCountDownProps = {
  targetTime: string;
  onFinish?: () => void;
};

export function ContestCountDown({
  targetTime,
  onFinish,
}: ContestCountDownProps) {
  const getTimeLeft = useCallback(() => {
    const now = new Date();
    const end = new Date(targetTime);

    if (end <= now) {
      return null;
    }

    let years = end.getFullYear() - now.getFullYear();
    let months = end.getMonth() - now.getMonth();
    let days = end.getDate() - now.getDate();
    let hours = end.getHours() - now.getHours();
    let minutes = end.getMinutes() - now.getMinutes();
    let seconds = end.getSeconds() - now.getSeconds();

    if (seconds < 0) {
      seconds += 60;
      minutes--;
    }

    if (minutes < 0) {
      minutes += 60;
      hours--;
    }

    if (hours < 0) {
      hours += 24;
      days--;
    }

    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }

    if (months < 0) {
      months += 12;
      years--;
    }

    console.log({
      years,
      months,
      days,
      hours,
      minutes,
      seconds,
    });
    return {
      years,
      months,
      days,
      hours,
      minutes,
      seconds,
    };
  }, [targetTime]);

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [getTimeLeft]);

  if (!timeLeft) {
    onFinish?.();
    return null;
  }

  const { years, months, days, hours, minutes, seconds } = timeLeft;
  const pad = (num: number) =>
    Number.isNaN(num) ? '00' : num.toString().padStart(2, '0');
  const isOnlyTime = years <= 0 && months <= 0 && days <= 0;

  return (
    <div className="flex gap-2 font-mono text-lg">
      {isOnlyTime
        ? (
            <span>
              {pad(hours)}
              :
              {pad(minutes)}
              :
              {pad(seconds)}
            </span>
          )
        : (
            <>
              {years > 0 && (
                <span>
                  {years}
                  {' '}
                  năm
                </span>
              )}
              {months > 0 && (
                <span>
                  {months}
                  {' '}
                  tháng
                </span>
              )}
              {days > 0 && (
                <span>
                  {days}
                  {' '}
                  ngày
                </span>
              )}
            </>
          )}
    </div>
  );
}
