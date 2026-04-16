'use client';
import { Avatar } from 'flowbite-react';
import Image from 'next/image';
import React from 'react';
import { CiMail } from 'react-icons/ci';
import { IoMdMore } from 'react-icons/io';
import { SelectLanguage } from '@/components';

function AdminHeader() {
  return (
    <header
      className="z-[1000] flex min-h-16 w-full shrink-0 items-center justify-between bg-amberGold pl-10 pr-12"
    >
      <div className="flex h-full w-fit items-center gap-4">
        <Image priority src="/images/logo/logo-full-white.png" width={200} height={30} alt="Logo" className="p-2" />
        <button type="button">
          <IoMdMore size={26} color="#00000080" />
        </button>
      </div>
      <div className="flex h-full items-center gap-5">
        <div className="relative flex items-center justify-center">
          <button type="button">
            <CiMail size={30} color="#00000080" />
          </button>
          <span className="absolute -right-1 -top-1 rounded-full bg-blazeOrange px-1 text-xs text-white">
            3
          </span>
        </div>
        <Avatar img="/images/teacher.png" size="sm" />
        <SelectLanguage />
      </div>
    </header>
  );
}

export { AdminHeader };
