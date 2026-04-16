import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const url = new URL(request.url);
    const classId = url.searchParams.get('classId');
    const res = await axiosPrivateInstance.post(`teachers/import?classId=${classId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return NextResponse.json(res.data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
