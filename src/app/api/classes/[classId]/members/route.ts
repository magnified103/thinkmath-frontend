import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await axiosPrivateInstance.post('classes/members/create', body);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    console.error('Error occurred during POST:', error.response?.data || error.message);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
