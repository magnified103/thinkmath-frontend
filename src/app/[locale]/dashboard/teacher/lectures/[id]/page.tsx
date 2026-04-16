import { LectureViewer } from '@/components/features/LecturesBuilder/LecturesViewer';

type LectureViewerPageProp = {
  params: Promise<{ id: string }>;
};

async function LectureViewerPage({ params }: LectureViewerPageProp) {
  const { id } = await params;

  return <LectureViewer lecutreId={id} />;
}

export default LectureViewerPage;
