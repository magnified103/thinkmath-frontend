import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request) {
  try {
    const res = await axiosPrivateInstance.get(`classes/owned`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });
    return NextResponse.json(res.data);
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
