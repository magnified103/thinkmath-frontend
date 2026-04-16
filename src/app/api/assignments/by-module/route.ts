import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const moduleId = searchParams.get('moduleId');

  if (!moduleId) {
    return new Response(JSON.stringify({ error: 'Missing moduleId' }), { status: 400 });
  }

  try {
    const res = await axiosPrivateInstance.get(`assignments/by-module?moduleId=${moduleId}&getAttemptsAndScore=true`, {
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
