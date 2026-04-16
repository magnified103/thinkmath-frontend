import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    console.log('ID received in GET:', id);
    const res = await axiosPrivateInstance.get(`attempt-problem-set-submits/${id}`);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
