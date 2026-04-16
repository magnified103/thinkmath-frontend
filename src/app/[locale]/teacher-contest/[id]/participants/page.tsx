'use client';

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { useParams } from 'next/navigation';
import React from 'react';
import { useIntl } from 'react-intl';
import OrganizersTable from '@/app/[locale]/teacher-contest/[id]/participants/organizers-table';
import ParticipantsTable from '@/app/[locale]/teacher-contest/[id]/participants/participants-table';
import PendingTable from '@/app/[locale]/teacher-contest/[id]/participants/pending-table';
import RejectedTable from '@/app/[locale]/teacher-contest/[id]/participants/rejected-table';
import { BackButton } from "@/components";

function ParticipantsPage() {
  const intl = useIntl();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="w-full gap-10 px-16">
      <BackButton />
      <TabGroup className="mt-4 w-11/12">
        <TabList className="flex gap-10 border-b-[0.5px] border-black/50">
          <Tab
            className={({ selected }) =>
              `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                selected
                  ? 'border-b-4 border-freshGreen focus-visible:outline-none'
                  : ''
              }`}
          >
            {intl.formatMessage({ id: 'participant.participant' })}
          </Tab>
          <Tab
            className={({ selected }) =>
              `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                selected
                  ? 'border-b-4 border-freshGreen focus-visible:outline-none'
                  : ''
              }`}
          >
            {intl.formatMessage({ id: 'participant.organizer' })}
          </Tab>
          <Tab
            className={({ selected }) =>
              `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                selected
                  ? 'border-b-4 border-freshGreen focus-visible:outline-none'
                  : ''
              }`}
          >
            {intl.formatMessage({ id: 'participant.pending_participant' })}
          </Tab>
          <Tab
            className={({ selected }) =>
              `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                selected
                  ? 'border-b-4 border-freshGreen focus-visible:outline-none'
                  : ''
              }`}
          >
            {intl.formatMessage({ id: 'participant.rejected_participant' })}
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel className="flex flex-col items-center gap-12 py-10">
            <ParticipantsTable id={id} />
          </TabPanel>
          <TabPanel className="flex flex-col items-center gap-12 py-12">
            <OrganizersTable id={id} />
          </TabPanel>
          <TabPanel className="flex flex-col items-center gap-12 py-12">
            <PendingTable id={id} />
          </TabPanel>
          <TabPanel className="flex flex-col items-center gap-12 py-12">
            <RejectedTable id={id} />
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}

export default ParticipantsPage;
