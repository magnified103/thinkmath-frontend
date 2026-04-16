import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const page = url.searchParams.get('page');
    const name = url.searchParams.get('name') || '';

    const res = await axiosPrivateInstance.get(`lectures/search?name=${name}${page ? `&page=${page}&size=5` : ''}`, {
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
