import { NextResponse } from 'next/server';
import { TOKEN_KEY } from '@/constants';
import { axiosPrivateInstance } from '@/services';
import { serverDeleteCookie } from '@/utils';

export async function POST() {
  try {
    const res = await axiosPrivateInstance.post('auth/signout');
    serverDeleteCookie(TOKEN_KEY);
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
