import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const contestId = searchParams.get('contestId');

  if (!contestId) {
    return new Response(JSON.stringify({ error: 'Missing contestId' }), { status: 400 });
  }

  try {
    const res = await axiosPrivateInstance.get(`assignments/by-contest?contestId=${contestId}&getAttemptsAndScore=true`, {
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
