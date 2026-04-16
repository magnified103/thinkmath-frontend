'use client';

import type { AssignmentProblemSet } from '@/types/assignment';

import { AcademicCapIcon } from '@heroicons/react/24/outline';
import { debounce } from 'lodash-es';
import { useCallback, useEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { searchProblemByName } from '@/actions/server/problem/searchProblemByName';
import { Input } from '@/components/basics';

type InputSearchProblemProps = {
  onChange?: (value: AssignmentProblemSet) => void;
};

export const InputSearchProblem = ({ onChange }: InputSearchProblemProps) => {
  const [value, setValue] = useState<string>('');
  const [result, setResult] = useState<AssignmentProblemSet[]>([]);

  const search = useCallback(async (inputStr: string) => {
    const res = await searchProblemByName(inputStr);
    setResult(res.data?.content ?? []);
  }, []);

  const [showPopover, setShowPopover] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const searchDebounced = useCallback(
    debounce(async (input: string) => {
      await search(input);
    }, 1000),
    [search],
  );

  useEffect(() => {
    if (value) {
      searchDebounced(value);
    }
  }, [value, searchDebounced]);

  const handleSelect = async (item: AssignmentProblemSet) => {
    setValue(item.name);
    onChange?.(item);
    setShowPopover(false);
  };

  const renderSearchValue = () => {
    if (result.length === 0) {
      return;
    }

    return (
      <>
        {result.map(item => (

          <span
            onClick={() => {
              handleSelect(item);
            }}
            key={item.id}
            className="flex cursor-pointer items-center space-x-3 px-4 py-2 hover:bg-neutral-100  sm:px-6"
          >
            <span className="block text-neutral-400">
              <AcademicCapIcon className="size-6 sm:size-8" />
            </span>
            <span className="block text-neutral-700 ">{item.name}</span>
          </span>
        ))}
      </>
    );
  };

  return (
    <div className="relative" ref={containerRef}>
      <Input
        placeholder="course"
        value={value}
        onChange={e => setValue(e.currentTarget.value)}
        onFocus={() => searchDebounced(value)}
        onClick={() => setShowPopover(true)}
      />
      {showPopover && !!value && (
        <div
          className={twMerge(
            'absolute left-0 z-40 top-full py-2 sm:py-5 shadow-xl  overflow-y-auto',
            'w-full min-w-[300px] sm:min-w-[400px] max-h-96',
            'bg-white ',
          )}
        >
          {renderSearchValue()}
        </div>
      )}
    </div>
  );
};
