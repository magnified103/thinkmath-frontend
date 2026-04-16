import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const url = new URL(request.url);
    const file = formData.get('file') as File;
    const folderName = url.searchParams.get('folderName');

    const uploadFormData = new FormData();
    uploadFormData.append('file', file);
    const res = await axiosPrivateInstance.post(
      `storage/upload?folderName=${folderName}`,
      uploadFormData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    console.log();
    return NextResponse.json(
      { success: false, error: error.response.data.message },
      { status: error.response.status },
    );
  }
}
