import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request, { params }: { params: Promise<{ classId: string; week: string }> }) {
  const { classId, week } = await params;

  try {
    const res = await axiosPrivateInstance.get(`lectures/by-class/${classId}/week/${week}`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });

    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
