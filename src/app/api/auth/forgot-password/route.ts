import { NextResponse } from 'next/server';
import { axiosPublicInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const data = await request.text();

    const url = `/auth/forgot-password?email=${data}`.replace('@', '%40');

    const res = await axiosPublicInstance.post(url, {});

    console.log('res data', res.data);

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
