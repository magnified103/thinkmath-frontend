import type { Params } from '@/types/Params';

export default async function HistoryPage({ params }: Params) {
  const { pageNumber } = await params;
  return (
    <div>
      <h1>{pageNumber}</h1>
    </div>
  );
}
