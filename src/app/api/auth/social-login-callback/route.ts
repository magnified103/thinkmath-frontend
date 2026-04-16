import { NextResponse } from 'next/server';
import { axiosPublicInstance } from '@/services';
import { setToken } from '@/utils';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const loginType = url.searchParams.get('loginType');
    const code = url.searchParams.get('code');
    const res = await axiosPublicInstance.get(
      `auth/social-login/callback?login_type=${loginType}&code=${code}`,
    );
    if ('data' in res.data) {
      const token = decodeURIComponent(res.data.data.accessToken);
      await setToken(token);
    }
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status },
    );
  }
}
