import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET() {
  try {
    const res = await axiosPrivateInstance.get('auth/refresh');
    console.log(res.data);
    return NextResponse.json({
      data: res.data,
    });
  } catch (error: any) {
    console.log('Error refreshing token:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
