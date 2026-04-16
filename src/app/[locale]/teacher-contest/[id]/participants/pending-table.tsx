import type {
  PendingParticipantType,
  UpdateEnrollmentBody,
} from '@/types/dashboard';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import {
  getContestEnrollments,
  updateContestEnrollmentStatus,
} from '@/actions/server/dashboard/contest/participant';
import Search from '@/assets/icons/features/search.svg';
import { Pagination } from "@/components/ui/pagination";
import { SEVER_ACTION_KIND } from '@/constants';
import { showError, showMessageSuccess } from '@/utils';

const PendingTable = ({ id }: { id: string }) => {
  const [participants, setParticipants] = useState<PendingParticipantType[]>(
    [],
  );
  const [totalPage, setTotalPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const intl = useIntl();

  useEffect(() => {
    getContestEnrollments(id, 'PENDING', currentPage).then((res) => {
      setParticipants((res.data as any)?.content as PendingParticipantType[]);
      setTotalPage((res.data as any)?.totalPages as number);
    });
  }, [id, currentPage]);

  const handleAction = async (status: string, userId: string) => {
    try {
      const body: UpdateEnrollmentBody = {
        userId,
        contestId: id,
        hasPaid: true,
        status,
      };
      const res = await updateContestEnrollmentStatus(body);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: 'common.message.success',
          }),
        );
        await getContestEnrollments(id, 'PENDING', currentPage).then(
          (result) => {
            setParticipants(
              (result.data as any)?.content as PendingParticipantType[],
            );
          },
        );
      } else {
        showError(
          intl.formatMessage({
            id: 'common.errors.500',
          }),
        );
      }
    } catch {
      showError(
        intl.formatMessage({
          id: 'common.errors.500',
        }),
      );
    }
  };

  return (
    <>
      <div className="flex w-3/4 items-center gap-10 rounded-full bg-[#F5F5F5] p-1 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
        <input
          type="text"
          className="w-full border-none bg-transparent outline-none focus:ring-0"
        />
        <button type="button" className="mr-6">
          <Image src={Search} width={28} height={28} alt="" />
        </button>
      </div>
      <div className="w-full overflow-x-auto rounded-b-[30px] rounded-t-[13px] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-amberGold">
            <tr>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                Order
              </th>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                Email
              </th>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                Full name
              </th>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                School
              </th>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-base font-medium tracking-wider"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-x divide-y divide-gray-200 bg-white">
            {participants.map((item, index) => (
              <tr
                key={item.user.profile.id}
                className={index % 2 === 0 ? '' : 'bg-[#EDEDED]'}
              >
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {index + 1}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item.user.email}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {`${item.user.profile.familyName} ${item.user.profile.middleName} ${item.user.profile.lastName}`}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item.user.profile.school}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  <span className="rounded-full bg-yellow-500 px-3 py-1 text-sm capitalize text-white">
                    {item.status.toLowerCase()}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-center">
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-blue-600"
                      onClick={() =>
                        handleAction('ACCEPTED', item.user.profile.id)}
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-red-600"
                      onClick={() =>
                        handleAction('REJECTED', item.user.profile.id)}
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-24 flex justify-center self-end font-semibold text-white">
        <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
      </div>
    </>
  );
};

export default PendingTable;
