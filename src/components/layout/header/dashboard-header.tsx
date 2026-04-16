'use client';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useMemo } from 'react';
import Contact from '@/assets/icons/features/contact.svg';
import Home from '@/assets/icons/features/home.svg';
import Introduce from '@/assets/icons/features/introduce.svg';
import News from '@/assets/icons/features/news.svg';
import Search from '@/assets/icons/features/search.svg';
import Logo from '@/assets/images/logo.svg';
import { MenuPopover } from '@/components/layout/header/menu-popover';
import { NoticePopover } from '@/components/layout/header/notice-popover';
import { ROLE } from '@/constants';
import { useHeaderHeight } from '@/hooks/useHeaderHeight';
import { useProfileDetailStore } from '@/stores';

function DashboardHeader() {
  const pathname = usePathname();
  const logo: StaticImageData = Logo;
  const { user } = useProfileDetailStore();
  const role = user?.role;
  const height = useHeaderHeight();

  const navRoutes = useMemo(
    () => [
      {
        path:
          role === ROLE.TEACHER
            ? '/dashboard/teacher/exam'
            : (role === ROLE.USER || role === ROLE.IMPORTED)
                ? '/dashboard/contests'
                : '/dashboard/teacher/exam',
        name: 'Home',
        icon: Home,
      },
      { path: '/introduce', name: 'Introduce', icon: Introduce },
      { path: '', name: 'News', icon: News },
      { path: '', name: 'Contact', icon: Contact },
    ],
    [role],
  );

  return (
    <header
      className="fixed z-[1000] flex min-h-14 w-full items-center justify-between border-b-[0.5px] border-b-[#00000080] bg-white px-12"
      style={{
        height: `${height}px`,
      }}
    >
      <Image src={logo} priority width={234} height={50} alt="Logo" className="h-auto w-56" />
      <div className="flex gap-5 text-lg font-semibold">
        {navRoutes.map(route => (
          <Link
            href={route.path}
            key={route.name}
            className={`flex items-center gap-2 rounded-lg p-2 px-4 duration-200 hover:bg-amberGold ${
              pathname === route.path && 'bg-amberGold'
            }`}
          >
            <Image src={route.icon} width={26} height={26} alt={route.name} className="h-7 w-auto" />
            <span>{route.name}</span>
          </Link>
        ))}
      </div>
      <div className="flex h-full items-center gap-7">
        <button type="button">
          <Image src={Search} width={30} height={30} alt="Search" className="h-7 w-auto" />
        </button>
        <NoticePopover />
        <MenuPopover />
      </div>
    </header>
  );
}

export { DashboardHeader };
