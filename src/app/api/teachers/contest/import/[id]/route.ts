import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const file = formData.get('file') as File;

    const uploadFormData = new FormData();
    uploadFormData.append('file', file);
    const res = await axiosPrivateInstance.post(
      `teachers/contest/import?contestId=${id}`,
      uploadFormData,
      {
        headers: {
          'Content-Type': 'text/csv',
        },
      },
    );
    return NextResponse.json({ data: res.data });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
