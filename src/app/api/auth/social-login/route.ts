import { NextResponse } from 'next/server';
import { axiosPublicInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const loginType = url.searchParams.get('loginType');
    const res = await axiosPublicInstance.get(
      `auth/social-login?login_type=${loginType}`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status },
    );
  }
}
