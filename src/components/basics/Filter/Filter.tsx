'use client';
import type { StoreApi, UseBoundStore } from 'zustand';
import React from 'react';
import { IoIosArrowBack } from 'react-icons/io';

type FilterProps = {
  useStore: UseBoundStore<StoreApi<any>>;
  name: string;
  tags: any[];

  onChange?: (tag: any) => void;
};

export function Filter({ useStore, name, tags, onChange }: FilterProps) {
  const functionName = name.charAt(0).toUpperCase() + name.slice(1);
  const { [name]: tagStore, [`set${functionName}`]: setTag } = useStore();

  return (
    <div className="flex flex-col gap-2">
      {tags.map(tag => (
        <button
          type="button"
          key={tag.id ?? tag.name}
          className="flex items-center gap-2 rounded-md p-1 text-base text-[#A3A3A3]"
          onClick={() => {
            setTag(tag);
            onChange && onChange(tag);
          }}
          style={{
            background: tagStore === tag ? '#FF5C00' : '',
            color: tagStore === tag ? '#fff' : '',
          }}
        >
          <IoIosArrowBack
            className="font-bold"
            size={22}
            style={{
              transform: 'rotate(180deg)',
            }}
          />
          <span>
            <b>{tag.name}</b>
          </span>
        </button>
      ))}
    </div>
  );
}
