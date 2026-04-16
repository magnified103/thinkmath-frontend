import type { FC } from 'react';
import React from 'react';

type Props = {
  dayOfMonth: number;
  date?: Date | undefined;
};

const DatePickerCustomDay: FC<Props> = ({ dayOfMonth }) => {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return <span className="react-datepicker__day_span">{dayOfMonth}</span>;
};

export { DatePickerCustomDay };
