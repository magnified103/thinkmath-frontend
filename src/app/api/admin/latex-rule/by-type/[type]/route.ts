import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ type: string }> }) {
  try {
    const { type } = await params;
    console.log('Type received in GET:', type);
    const res = await axiosPrivateInstance.get(`admin/latex-rules/by-type/${type}`);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ type: string }> }) {
  try {
    const { type } = await params;
    const body = await request.json();
    console.log('Type received in POST:', {
      ...body,
      ruleType: type,

    });
    const res = await axiosPrivateInstance.post(`admin/latex-rules`, {
      ...body,
      ruleType: type,

    }, {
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
