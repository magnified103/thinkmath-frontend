import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET() {
  try {
    const res = await axiosPrivateInstance.get('actuator/health');

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
