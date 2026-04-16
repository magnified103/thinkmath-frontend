import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET() {
  try {
    const res = await axiosPrivateInstance.get('users/me');
    console.log(res.data);
    return NextResponse.json({
      data: res.data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const data = await request.json();
    const res = await axiosPrivateInstance.patch('users/me', data);
    return NextResponse.json({
      data: res.data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
