import { axiosPrivateInstance } from '@/services';
import { handleApiRouteError } from '@/utils';

export async function GET(request: Request, { params }: { params: Promise<{ assignmentId: string }> }) {
  try {
    const { assignmentId } = await params;

    const res = await axiosPrivateInstance.get(
      `teachers/assignment/${assignmentId}/export-attempts`,
      {
        responseType: 'stream'
      }
    );

    const headers = new Headers();
    // Set headers for the response
    headers.set('Content-Type', res.headers['content-type']);
    headers.set('Content-Disposition', res.headers['content-disposition']);

    // Return the stream directly
    return new Response(res.data, {
      status: 200,
      headers
    });
  } catch (error: unknown) {
    return handleApiRouteError(error);
  }
}
