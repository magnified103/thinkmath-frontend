import { ClassForm } from '@/components/features/class';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ClassForm id={id} />;
}
