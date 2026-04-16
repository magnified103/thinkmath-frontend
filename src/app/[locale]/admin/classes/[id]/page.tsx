'use client';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { useParams } from 'next/navigation';
import React, { useState } from 'react';
import { ListAssignment, ListLecture, ListNotification, ParticipantsTable } from '@/components/features/class';

function Page() {
  const [loading, setLoading] = useState<boolean>(false);
  const { id } = useParams<{ id: string }>();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="px-10 py-5">
      <div className="flex w-full items-center justify-center">
        <h1 className="text-4xl font-bold text-royalBlue">Class 3A1</h1>
      </div>

      <div className="flex flex-col gap-3 pt-5">
        <TabGroup className="w-full">
          <TabList className="flex gap-10 border-b-[0.5px] border-black/50">
            <Tab
              className={({ selected }) =>
                `pr-3 py-4 leading-[100%] text-2xl font-semibold 
                ${selected && 'border-b-4 border-freshGreen focus-visible:outline-none'}`}
            >
              Lectures
            </Tab>
            <Tab
              className={({ selected }) =>
                `pr-3 py-4 leading-[100%] text-2xl font-semibold 
                ${selected && 'border-b-4 border-freshGreen focus-visible:outline-none'}`}
            >
              Assignments
            </Tab>
            <Tab
              className={({ selected }) =>
                `pr-3 py-4 leading-[100%] text-2xl font-semibold 
                ${selected && 'border-b-4 border-freshGreen focus-visible:outline-none'}`}
            >
              Participants
            </Tab>
            <Tab
              className={({ selected }) =>
                `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                  selected
                    ? 'border-b-4 border-freshGreen focus-visible:outline-none'
                    : ''
                }`}
            >
              Notifications
            </Tab>
          </TabList>

          <TabPanels>
            <TabPanel className="flex flex-col items-center gap-12 py-10">
              <ListLecture classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ListAssignment classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ParticipantsTable classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ListNotification classId={id} />
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </div>
    </div>
  );
}

export default Page;
