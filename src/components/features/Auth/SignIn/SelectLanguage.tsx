import Image from 'next/legacy/image';
import React from 'react';

import { twMerge } from 'tailwind-merge';

import { icons } from '@/assets/icons/common';

type SelectLanguageProps = {
  className?: string;
};

function SelectLanguage({ className }: SelectLanguageProps) {
  return (
    <div className={twMerge('flex items-center gap-1', className)}>
      <Image src={icons.EARTH_LINE} alt="Background" width={30} height={30} />
      <Image src={icons.v_LINE} alt="Background" width={16} height={8} />
    </div>
  );
}

export { SelectLanguage };
