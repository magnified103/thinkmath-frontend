import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const res = await axiosPrivateInstance.post(
      'attempt-problem-set-submits/submit',
      data,
      { headers: { 'Content-Type': 'application/json' } },
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
