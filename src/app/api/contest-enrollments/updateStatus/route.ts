import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function PATCH(request: Request) {
  try {
    const data = await request.json();

    const res = await axiosPrivateInstance.patch(
      `/contest-enrollments/updateStatus?userId=${data.userId}&contestId=${data.contestId}&hasPaid=${data.hasPaid}&status=${data.status}`,
    );
    console.log(`/contest-enrollments/updateStatus?userId=${data.userId}&contestId=${data.contestId}&hasPaid=${data.hasPaid}&status=${data.status}`);

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
