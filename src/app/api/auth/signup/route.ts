import { NextResponse } from 'next/server';
import { REGISTRATION_TOKEN } from '@/constants';
import { axiosPublicInstance } from '@/services';
import { serverSetCookie } from '@/utils';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const res = await axiosPublicInstance.post('auth/signup', data);

    if (typeof res.data === 'string') {
      await serverSetCookie(REGISTRATION_TOKEN, res.data);
    }
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.response?.data?.message || error.message,
      },
      { status: 500 },
    );
  }
}
