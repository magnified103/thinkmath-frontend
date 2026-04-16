'use client';

import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline';
import { useEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

type Option = {
  label: string;
  value: string;
};

type SelectCustomProps = {
  options: Option[];
  value?: string[];
  onChange: (selected: string[]) => void;
  singleSelect?: boolean;
  placeholder?: string;
};

export const SelectCustom = ({
  options,
  value,
  onChange,
  singleSelect = false,
  placeholder = '',
}: SelectCustomProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<string[]>(value || []);

  const toggleSelection = (selectedValue: string) => {
    if (singleSelect) {
      onChange([selectedValue]);
      setValues([selectedValue]);
      setIsOpen(false);
    } else {
      const updatedValues = values.includes(selectedValue)
        ? values.filter(v => v !== selectedValue)
        : [...values, selectedValue];
      onChange(updatedValues);
      setValues(updatedValues);
    }
  };

  const isPlaceholder = values.length === 0;

  useEffect(() => {
    if (value) {
      setValues(value);
    }
  }, [value]);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current
        && !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className={twMerge(
          `w-full flex items-center rounded-lg border bg-[#FFF8E6] px-4 py-3 text-left focus:border-amberGold focus:outline-none focus:ring-amberGold/50 ${
            isPlaceholder ? 'text-gray-400' : 'text-black'
          }`,
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>
          {' '}
          {isPlaceholder
            ? placeholder
            : options
                .filter(opt => values.includes(opt.value))
                .map(opt => opt.label)
                .join(', ')}
        </span>

        <div className="ml-auto">
          {isOpen
            ? (
                <ChevronUpIcon className="size-6" />
              )
            : (
                <ChevronDownIcon className="size-6" />
              )}
        </div>
      </button>

      {isOpen && (
        <ul className="absolute left-0 z-50 mt-1 max-h-48 w-full overflow-auto rounded border bg-white shadow-md">
          {options.map(option => (
            <li
              key={option.value}
              role="none"
              onClick={() => toggleSelection(option.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  toggleSelection(option.value);
                }
              }}
              className={`flex cursor-pointer items-center justify-between px-4 py-2 hover:bg-gray-100 ${
                values.includes(option.value) ? 'bg-blue-100' : ''
              }`}
            >
              <span>{option.label}</span>
              {values.includes(option.value) && (
                <CheckIcon className="size-6" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
