'use client';
import type { LectureDetail } from '@/types';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { getLectureDetail } from '@/actions/server/lecture';
import { Input, Textarea } from '@/components';
import { Container } from '@/components/basics/Container';
import { Sidebar } from '@/components/layout/sidebar';
import { useHeaderHeight } from '@/hooks';
import { useProfileDetailStore } from '@/stores';

export type LectureViewerProps = {
  lecutreId: string;
};

export function LectureViewer({ lecutreId }: LectureViewerProps) {
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const height = useHeaderHeight();
  const [lecture, setLecture] = useState<LectureDetail>({
    name: '',
    description: '',
    content: '',
    level: 12,
    userId: user?.id || '',
    metadata: [],
    categories: [],
    category: [],
    public: true,
    id: '',
  });

  useEffect(() => {
    getLectureDetail(lecutreId).then((res) => {
      if (res.data) {
        setLecture(res.data as any);
      }
    });
  }, [lecutreId]);

  return (
    <div className="flex h-fit w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex h-auto w-full justify-center">
        <div className="mt-8 h-auto w-3/4 p-4">
          <Container title="Lecture Viewer">
            <h2 className="pb-1 text-lg font-medium">Lecture name</h2>
            <Input
              placeholder="Enter lecture name"
              value={lecture.name}
              onChange={() =>
                setLecture(prev => ({ ...prev, name: prev.name }))}
            />
            <h2 className="mt-3 pb-1 text-lg font-medium">Lecture content</h2>
            <Textarea
              placeholder="Enter lecture content"
              value={lecture.content}
              onChange={() =>
                setLecture(prev => ({ ...prev, content: prev.content }))}
            />
            <h2 className="mt-3 pb-1 text-lg font-medium">Grade</h2>
            <Input
              value={lecture.level.toString()}
              onChange={() =>
                setLecture(prev => ({
                  ...prev,
                  level: Number.parseInt(prev.level.toString()),
                }))}
            />
            {lecture.metadata.length > 0 && (
              <>
                <h2 className="mt-3 pb-1 text-xl font-medium">
                  Lecture metadata
                </h2>
                <div className="my-2 flex max-h-[200px] flex-col gap-2 overflow-y-auto rounded-lg border p-2">
                  {lecture.metadata.map((m, index) => (
                    <div key={`${m.type}-${m.dataLink}`} className="flex items-center gap-4">
                      <p className="rounded-lg bg-slate-200 px-3 py-1">
                        {m.type}
                      </p>
                      <a
                        href={m.dataLink}
                        target="_blank"
                        rel="noreferrer"
                        className="line-clamp-1 w-full overflow-hidden whitespace-nowrap"
                      >
                        {m.dataLink.split('/').pop()}
                      </a>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className="mt-4 flex items-center gap-4">
              {(lecture as any).category.length > 0 && (
                <div className="w-1/2">
                  <h2 className="pb-1 text-lg font-medium">Subject</h2>
                  <Input
                    value={(lecture as any).category[0]?.name}
                    onChange={() => {
                      setLecture(prev => prev);
                    }}
                  />
                </div>
              )}
            </div>
            <button
              type="button"
              className="mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                router.push(`/dashboard/teacher/lectures/${lecture.id}/edit`);
              }}
            >
              Edit
            </button>
          </Container>
        </div>
      </div>
    </div>
  );
}
