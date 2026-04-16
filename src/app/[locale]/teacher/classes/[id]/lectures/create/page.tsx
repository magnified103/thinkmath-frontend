import { LectureClassEditor } from "@/components";

export type LectureCreationProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};
export default async function LectureCreation({
  params,
}: LectureCreationProps) {
  const { locale, id } = await params;

  return <LectureClassEditor classId={id} />;
}
