import type { ParticipantType } from '@/types/dashboard';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { getParticipants } from '@/actions/server/dashboard/contest/participant';
import Search from '@/assets/icons/features/search.svg';
import { Pagination } from "@/components/ui/pagination";

const ParticipantsTable = ({ id }: { id: string }) => {
  const [participants, setParticipants] = useState<ParticipantType[]>([]);
  const [totalPage, setTotalPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getParticipants(id, currentPage).then((res) => {
      setParticipants((res.data as any)?.content as ParticipantType[]);
      setTotalPage((res.data as any)?.totalPages as number);
    });
  }, [id, currentPage]);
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
                Finished round
              </th>
              <th
                scope="col"
                className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
              >
                Score
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-base font-medium tracking-wider"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-x divide-y divide-gray-200 bg-white">
            {participants.map((item, index) => (
              <tr
                key={item.userProfile?.id}
                className={index % 2 === 0 ? '' : 'bg-[#EDEDED]'}
              >
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {index + 1}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item?.email}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {`${item.userProfile?.familyName} ${item.userProfile?.middleName} ${item.userProfile?.lastName}`}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item.userProfile?.school}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item.finishedRound}
                </td>
                <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                  {item.score}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-center">
                  <span
                    className={`${
                      item.active ? 'text-[#17C104]' : 'text-[#FF0000]'
                    }`}
                  >
                    {item.active ? 'Active' : 'Inactive'}
                  </span>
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

export default ParticipantsTable;
