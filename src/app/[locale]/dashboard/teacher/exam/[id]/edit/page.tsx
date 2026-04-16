import { QuizEditor } from '@/components/features/Quiz';

type QuizProp = {
  params: Promise<{ id: string }>;
};

async function QuizBuilder({ params }: QuizProp) {
  const { id } = await params;

  return <QuizEditor problemsetId={id} />;
}

export default QuizBuilder;
