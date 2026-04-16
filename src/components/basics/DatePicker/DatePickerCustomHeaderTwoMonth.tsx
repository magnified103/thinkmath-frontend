/* eslint-disable tailwindcss/no-custom-classname -- react-datepicker library classes */
import type { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

import React from 'react';

function DatePickerCustomHeaderTwoMonth({
  monthDate,
  decreaseMonth,
  increaseMonth,
}: ReactDatePickerCustomHeaderProps) {
  return (
    <div>
      <button
        aria-label="Previous Month"
        className="react-datepicker__navigation react-datepicker__navigation--previous absolute left-0 flex items-center justify-center rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
        onClick={decreaseMonth}
        type="button"
      >
        <span className="react-datepicker__navigation-icon react-datepicker__navigation-icon--previous">
          <ChevronLeftIcon className="size-4" />
        </span>
      </button>
      <span className="react-datepicker__current-month">
        {monthDate.toLocaleString('en-US', {
          month: 'long',
          year: 'numeric',
        })}
      </span>
      <button
        aria-label="Next Month"
        className="react-datepicker__navigation react-datepicker__navigation--next absolute  -right-0 top-0 flex items-center justify-center rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
        type="button"
        onClick={increaseMonth}
      >
        <span className="react-datepicker__navigation-icon react-datepicker__navigation-icon--next">
          <ChevronRightIcon className="size-4" />
        </span>
      </button>
    </div>
  );
}

export { DatePickerCustomHeaderTwoMonth };
