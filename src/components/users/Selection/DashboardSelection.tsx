'use client';
import { useEffect, useRef, useState } from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import { Input } from '@/components/basics';

export type Option = {
  value: string | number;
  label: string;
};

export type DashboardSelectionProps = {
  options: Option[];
  size?: 'sm' | 'md' | 'lg';
  onChange?: (option: Option) => void;
  placeholder?: string;
  isSearchable?: boolean;
  onValueChange?: (value: any) => void;
};

export function DashboardSelection({
  options,
  onChange,
  placeholder,
  isSearchable = false,
  onValueChange,
  size = 'md',
}: DashboardSelectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [searchValue, setSearchValue] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option);
    setIsOpen(false);
    if (onChange) {
      onChange(option);
    }
  };

  const toggleDropdown = () => {
    if (isSearchable !== undefined && isSearchable) {
      setSearchValue(searchValue);
    }
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current
      && !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isSearchable) {
      onValueChange && onValueChange(searchValue);
    }
  }, [isSearchable, onValueChange, searchValue]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-full border border-gray-300 bg-white font-bold"
        style={{
          padding:
            (size === 'sm' && '0.2rem 1rem')
            || (size === 'md' && '0.75rem 1.5rem')
            || (size === 'lg' && '1rem 2rem')
            || '0.75rem 1.5rem',
        }}
        onClick={toggleDropdown}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <span className={`transition-transform ${isOpen ? '-rotate-90' : ''}`}>
          <IoIosArrowBack />
        </span>
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 z-[10000] mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white shadow-lg">
          {isSearchable && (
            <Input
              key="search"
              placeholder="Search..."
              className="w-full border-none bg-transparent text-lg outline-none focus:!ring-0"
              value={searchValue}
              onChange={(value) => {
                setSearchValue(value.target.value);
              }}
            />
          )}
          {options.map(option => (
            <button
              type="button"
              key={option.value}
              className={`w-full cursor-pointer px-4 py-2 font-bold hover:bg-gray-200 ${
                selectedOption?.value === option.value
                  ? 'bg-gray-100 font-bold'
                  : ''
              }`}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
