'use client';
import type { ClassDto } from '@/types/classes';
import React, { useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { ManagerButton } from '@/components';
import { ClassCard } from '@/components/features/class/class-card';
import { SearchInput } from '@/components/ui/search-input';
import { mockClasses } from '@/types/classes/data';

function Page() {
  const [classes, setClasses] = useState<ClassDto[]>(mockClasses);
  const [loading, setLoading] = useState<boolean>(false);

  // useEffect(() => {
  //   Promise.all([getProblemSetByMe()]).then((res) => {
  //     const data = res[0].data;
  //     if (Array.isArray((data as any).content)) {
  //       setProblems((data as any).content);
  //     }
  //     setLoading(false);
  //   });
  // }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="px-10 py-5">
      <div className="flex items-center gap-10">
        <div className="flex w-full items-center justify-between border-b py-3">
          <h2 className="text-xl font-bold text-royalBlue">Managed Class</h2>
          <ManagerButton content="Create New Class" icon={<IoMdAdd />} />
        </div>

        <SearchInput />
      </div>

      <div className="mt-10 flex w-full justify-between">
        <div className="w-3/4 space-y-4">
          {classes.map(item => (
            <ClassCard
              key={item.id}
              classDto={item}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Page;
