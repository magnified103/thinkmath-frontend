import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const res = await axiosPrivateInstance.post(
      'attempt-problem-set-submits/submitQuestion',
      data,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    if (error.response) {
      const status = error.response.status || 500;
      const errorData = error.response.data || { message: 'Unknown error' };
      return NextResponse.json(errorData, { status });
    }

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
