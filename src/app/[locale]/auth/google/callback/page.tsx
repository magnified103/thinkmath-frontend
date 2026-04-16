'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { socialLoginCallback } from '@/actions/server/auth';
import { getPersonalInfo } from '@/actions/server/user';
import { LoadingContainer } from '@/components';
import { APP_ROUTERS, ROLE, SEVER_ACTION_KIND } from '@/constants';
import { useProfileDetailStore } from '@/stores';
import { showError, showMessageSuccess } from '@/utils';

export default function LoginSocialPage() {
  const searchParam = useSearchParams();
  const intl = useIntl();
  const { setUser } = useProfileDetailStore();
  const code = searchParam?.get('code') ?? '';
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const signInSocial = useCallback(async () => {
    try {
      const res = await socialLoginCallback({
        loginType: 'google',
        code,
      });
      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: 'common.message.success',
          }),
        );
        const userInfo = await getPersonalInfo();
        if (userInfo?.kind === SEVER_ACTION_KIND.OK) {
          setUser(userInfo.data);
        }
        if (
          userInfo.data?.role === ROLE.ADMIN
          || userInfo.data?.role === ROLE.TEACHER
        ) {
          router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
        } else {
          router.push(APP_ROUTERS.DASHBOARD_CONTESTS);
        }
      } else {
        showError(
          intl.formatMessage({
            id: 'common.errors.500',
          }),
        );
      }
    } catch {
      showError(
        intl.formatMessage({
          id: 'common.errors.500',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, [code, intl, router, setUser]);

  useEffect(() => {
    signInSocial();
  }, [signInSocial]);

  return <LoadingContainer loading={isLoading}></LoadingContainer>;
}
