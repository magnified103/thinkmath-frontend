import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function DELETE(request: Request, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  try {
    console.log('Deleting class with ID:', classId);
    const res = await axiosPrivateInstance.delete(`classes/${classId}/cascade`);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
