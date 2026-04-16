import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request, { params }: { params: Promise<{ classId: string; week: string }> }) {
  const { classId, week } = await params;

  if (!classId || !week) {
    return NextResponse.json({ success: false, error: 'Missing required parameters' }, { status: 400 });
  }

  try {
    const res = await axiosPrivateInstance.get(`modules/by-class/${classId}/week/${week}`);

    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
