import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assignmentId: string }> },
) {
  const { assignmentId } = await params;
  const url = new URL(request.url);
  const problemId = url.searchParams.get('level');
  const duration = url.searchParams.get('duration');
  const submitLimit = url.searchParams.get('submitLimit');

  const formData = await request.formData();
  const file = formData.get('file') as File;

  const uploadFormData = new FormData();
  uploadFormData.append('file', file);

  try {
    const res = await axiosPrivateInstance.post(`/problems/uploadProblemSetFile/${assignmentId}?level=${problemId}&duration=${duration}&submitLimit=${submitLimit}`, uploadFormData);
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
