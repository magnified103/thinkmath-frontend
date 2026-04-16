import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const contestId = url.searchParams.get('contestId');
    const page = url.searchParams.get('page');
    const res = await axiosPrivateInstance.get(
      `assignments/by-contest/teacher?contestId=${contestId}&page=${page}&size=10`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
