import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');
    const res = await axiosPrivateInstance.get(`lectures/lecture/owned?page=${page}&size=12`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
