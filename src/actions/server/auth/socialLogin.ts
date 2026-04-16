import { transformAxiosResServerRes } from '@/utils';

export type SocialLoginRes = {
  success: boolean;
  message: string;
  data: null;
};

export const socialLogin = async (loginType: string) => {
  const res = await fetch(`/api/auth/social-login?loginType=${loginType}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<SocialLoginRes>(result);
};
