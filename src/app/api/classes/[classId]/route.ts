import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

type ParamType = {
  params: Promise<{ classId: string }>;
};

export async function GET(request: Request, { params }: ParamType) {
  const { classId } = await params;
  try {
    const res = await axiosPrivateInstance.get(`classes/${classId}`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, { params }: ParamType) {
  const { classId } = await params;
  try {
    const data = await request.json();
    console.log('PATCH data:', data);
    const res = await axiosPrivateInstance.patch(
      `/classes/${classId}/update`,
      data,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
