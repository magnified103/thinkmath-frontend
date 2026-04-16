import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const page = url.searchParams.get('page');
    const size = url.searchParams.get('size');
    const res = await axiosPrivateInstance.get(
      `/assignments/daily/rank?page=${page}&size=${size}`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
