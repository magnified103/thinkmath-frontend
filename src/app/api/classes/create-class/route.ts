import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const res = await axiosPrivateInstance.post(
      `/classes/create-class`,
      data,
    );

    return NextResponse.json(res.data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
