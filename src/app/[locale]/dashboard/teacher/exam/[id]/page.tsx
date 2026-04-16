import { QuizViewer } from "@/components/features/Quiz";

type QuizProp = {
  params: Promise<{ id: string }>;
};

async function QuizBuilder({ params }: QuizProp) {
  const { id } = await params;

  return <QuizViewer problemSetId={id} />;
}

export default QuizBuilder;
