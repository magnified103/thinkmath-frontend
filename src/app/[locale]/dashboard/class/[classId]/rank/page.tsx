'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getRankByClass } from '@/actions/server/dashboard/classes';
import { Ranking } from '@/components/features/Dashboard/Ranking';

export default function LeaderBoardPage() {
  const pathname = usePathname();
  const classId = pathname.split('/')[3];

  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      Promise.all([getRankByClass(classId)]).then((res) => {
        setData((res[0].data as any).content);
        setLoading(false);
      });
    } catch {
      setLoading(false);
    }
  }, [classId]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (!data) {
    return <div>No data</div>;
  }

  return <Ranking data={data} />;
}
