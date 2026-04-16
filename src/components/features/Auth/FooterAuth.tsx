'use client';
import Link from 'next/link';
import React from 'react';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import { SocialNetwork } from './SignIn';

type FooterAuthProps = {
  className?: string;
};

function FooterAuth({ className }: FooterAuthProps) {
  const intl = useIntl();
  return (
    <div className={twMerge('w-full', className)}>
      <div className="flex flex-col items-center text-xl font-semibold text-silverMist">
        <div className="my-6 flex items-center gap-1">
          <span>{intl.formatMessage({ id: 'footer.have_account' })}</span>
          <Link href="" className="text-black">
            {intl.formatMessage({ id: 'common.button.sign_up' })}
          </Link>
        </div>
        <span className="mb-2">
          {intl.formatMessage({ id: 'footer.can_sign_in' })}
        </span>
        <SocialNetwork />
      </div>
    </div>
  );
}

export default FooterAuth;
