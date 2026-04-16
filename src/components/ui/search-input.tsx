import Image from 'next/image';
import React, { useCallback, useEffect, useState } from 'react';
import Search from '@/assets/icons/features/search.svg';

type SearchInputProps = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  placeholder?: string;
  className?: string;
  onSearch?: (value: string) => void;
  debounceDelay?: number;
};

function SearchInput({
  size = 'md',
  placeholder = 'Search...',
  onSearch,
  className,
  debounceDelay = 300
}: SearchInputProps) {
  const [searchValue, setSearchValue] = useState('');

  const sizeClasses = {
    sm: 'w-40 h-8 text-sm',
    md: 'w-60 h-10 text-base',
    lg: 'w-80 h-12 text-lg',
    xl: 'w-96 h-12'
  };

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchValue);
      }
    }, debounceDelay);

    return () => clearTimeout(timer);
  }, [searchValue, debounceDelay, onSearch]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  }, []);

  const handleSearch = useCallback(() => {
    if (onSearch) {
      onSearch(searchValue);
    }
  }, [searchValue, onSearch]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  return (
    <div className={`flex items-center gap-2 rounded-full bg-[#F5F5F5] p-1 drop-shadow-4xl ${sizeClasses[size]} ${className}`}>
      <input
        type="text"
        placeholder={placeholder}
        value={searchValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyPress}
        className="w-full border-none bg-transparent outline-none focus:ring-0"
      />
      <button
        type="button"
        className="mr-3 text-gray-500 transition-colors hover:text-gray-700"
        onClick={handleSearch}
      >
        <Image src={Search} width={28} height={28} alt="Search" />
      </button>
    </div>
  );
}

export { SearchInput };
