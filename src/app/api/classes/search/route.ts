import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const name = url.searchParams.get('name');
    if (!name || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Name query parameter is required' },
        { status: 400 },
      );
    }

    const res = await axiosPrivateInstance.get(`classes/search?name=${name}`, {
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
