'use client';
import type { DatePickerProps } from 'react-datepicker';
import type { ControllerRenderProps } from 'react-hook-form';
import React from 'react';
import RDatePicker from 'react-datepicker';

import { twMerge } from 'tailwind-merge';
import {
  DatePickerCustomDay,
  DatePickerCustomHeaderTwoMonth,
} from '@/components';
import { DATE_FORMAT } from '@/constants';

import styles from './index.module.scss';

export type DatePickerCustomProps = {
  className?: string;
} & Partial<ControllerRenderProps> &
DatePickerProps;

const DatePicker = ({
  ref,
  className = '',
  value,
  ...restProps
}: DatePickerCustomProps & {
  ref?: React.RefObject<RDatePicker | null>;
}) => {
  return (
    <RDatePicker
      ref={ref}
      dateFormat={DATE_FORMAT.DMY}
      renderCustomHeader={p => <DatePickerCustomHeaderTwoMonth {...p} />}
      showPopperArrow={false}
      renderDayContents={(day, date) => (
        <DatePickerCustomDay dayOfMonth={day} date={date} />
      )}
      {...restProps}
      selected={value}
      className={twMerge(
        'h-12 pl-3 border text-lg rounded-xl w-full border-solid border-neutral-200 focus-visible:!outline-none focus:!border-primary-300 focus:!border-amberGold focus:!ring focus:!ring-amberGold focus:!ring-opacity-50 bg-[#FFF8E6]',
        className,
      )}
      popperClassName={`overflow-hidden rounded-3xl shadow-lg ring-1 ring-black ring-opacity-5 bg-white dark:bg-neutral-800 p-4 z-50 ${styles['date-picker-custom']}`}
    />
  );
};

DatePicker.displayName = 'DatePicker';

export { DatePicker };
