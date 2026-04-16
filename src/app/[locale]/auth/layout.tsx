import type { ReactNode } from 'react';
import Image from 'next/image';
import BgAuth from '@/assets/images/auth/bg-auth.png';

type AuthLayoutProps = {
  children: ReactNode;
};

export default async function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex h-full">
      <Image
        src={BgAuth}
        alt="Background"
        className="aspect-[1.09] h-[90%] w-[61.25%] -scale-x-100 rounded-bl-[50px] max-md:hidden"
      />
      <div className="w-full max-md:px-10 md:px-2 xl:px-28">{children}</div>
    </div>
  );
}
