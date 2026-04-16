import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const response = await axiosPrivateInstance.get(`/assignments/classes/${id}/deadline`);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error fetching assignment deadline:', error);
    return NextResponse.error();
  }
}
