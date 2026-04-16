import { LectureEditor } from '@/components/features/LecturesBuilder/LectureEditor';

type LectureViewerPageProp = {
  params: Promise<{ id: string }>;
};

async function LectureViewerPage({ params }: LectureViewerPageProp) {
  const { id } = await params;

  return <LectureEditor lecutreId={id} />;
}

export default LectureViewerPage;
