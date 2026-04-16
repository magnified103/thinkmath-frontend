import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function PATCH(request: Request) {
  try {
    const data = await request.json();

    const res = await axiosPrivateInstance.patch('users/me', data);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    if (error.response) {
      const status = error.response.status || 500;
      const errorData = error.response.data || { message: 'Unknown error' };
      return NextResponse.json(errorData, { status });
    }

    return NextResponse.json(
      { success: false, error: error.response?.data?.message },
      { status: error.response?.status || 500 },
    );
  }
}
