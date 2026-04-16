'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getRankByContest } from '@/actions/server/dashboard/contest';
import { Ranking } from '@/components/features/Dashboard/Ranking';

export default function LeaderBoardPage() {
  const pathname = usePathname();
  const contestId = pathname.split('/')[3];

  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemSize, setItemSize] = useState(20);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    try {
      Promise.all([getRankByContest(contestId, currentPage)]).then((res) => {
        setData((res[0].data as any).content);
        setTotalPages((res[0].data as any).totalPages);
        setItemSize((res[0].data as any).size);
        setLoading(false);
      });
    } catch {
      setLoading(false);
    }
  }, [contestId, currentPage]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (!data) {
    return <div>No data</div>;
  }

  return (
    data
    && data.length > 0 && (
      <Ranking
        data={data}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        totalPage={totalPages}
        itemSize={itemSize}
      />
    )
  );
}
