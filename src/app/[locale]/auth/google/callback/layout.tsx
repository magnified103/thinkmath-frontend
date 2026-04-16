import type { ReactNode } from 'react';
import Image from 'next/image';
import BgAuth from '@/assets/images/auth/bg-auth.png';

type LoginGoogleLayoutProps = {
  children: ReactNode;
};

export default async function LoginGoogleLayout({
  children,
}: LoginGoogleLayoutProps) {
  return (
    <div className="fixed left-0 top-0 flex h-screen w-screen">
      <Image
        src={BgAuth}
        alt="Background"
        fill
        className="-scale-x-100 rounded-bl-[50px] object-cover max-md:hidden"
      />
      <div className="w-full max-md:px-10 md:px-2 xl:px-28">{children}</div>
    </div>
  );
}
