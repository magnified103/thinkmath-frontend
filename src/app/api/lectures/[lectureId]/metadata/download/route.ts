import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ lectureId: string }> }) {
  const { lectureId } = await params;
  try {
    const res = await axiosPrivateInstance.get(`lectures/${lectureId}/metadata/download`, {
      responseType: 'arraybuffer',
    });

    console.log(res);
    return new Response(res.data, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${lectureId}.zip"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status },
    );
  }
}
