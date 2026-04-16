import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');

    const res = await axiosPrivateInstance.get(`contests/owned?page=${page}&size=12`);
    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
