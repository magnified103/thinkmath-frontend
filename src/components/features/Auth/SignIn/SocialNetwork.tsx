import Image from 'next/legacy/image';
import React from 'react';

import { twMerge } from 'tailwind-merge';

import { socialNetwork } from '@/assets/icons/socialNetwork';

type SocialNetworkProps = {
  className?: string;
};

function SocialNetwork({ className }: SocialNetworkProps) {
  return (
    <div className={twMerge('flex items-center gap-4', className)}>
      <Image
        src={socialNetwork.FACEBOOK}
        width={30}
        height={30}
        alt="facebook"
        className="cursor-pointer"
      />
      <Image
        src={socialNetwork.GOOGLE}
        width={30}
        height={30}
        alt="google"
        className="ml-1 cursor-pointer"
      />
      <Image
        src={socialNetwork.COCCOC}
        width={40}
        height={40}
        alt="coccoc"
        className="cursor-pointer"
      />
    </div>
  );
}

export { SocialNetwork };
