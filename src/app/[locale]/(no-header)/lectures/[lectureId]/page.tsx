import { WatchLesson } from '@/components';

export default async function Page({ params }: { params: Promise<{ lectureId: string }> }) {
  const { lectureId } = await params;
  return <WatchLesson lectureId={lectureId} />;
}
