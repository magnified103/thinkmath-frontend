import { NextResponse } from 'next/server';
import { axiosPublicInstance } from '@/services';
import { getRegistrationToken, handleApiRouteError, setToken } from '@/utils';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const code = url.searchParams.get('code');

    const token = await getRegistrationToken();

    const res = await axiosPublicInstance.get(`auth/verify?code=${code}`, {
      headers: {
        'X-Registration-Token': token,
      },
    });
    if (typeof res.data === 'string') {
      await setToken(res.data);
    }
    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
