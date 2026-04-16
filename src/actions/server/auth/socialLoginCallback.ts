import { transformAxiosResServerRes } from '@/utils';

export type SocialLoginCallbackRes = {
  success: boolean;
  message: string | null;
  data: {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
  };
};

export type SocialLoginCallbackParam = {
  loginType: string;
  code: string;
};

export const socialLoginCallback = async (data: SocialLoginCallbackParam) => {
  const res = await fetch(
    `/api/auth/social-login-callback?loginType=${data.loginType}&code=${data.code}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<SocialLoginCallbackRes>(result);
};
