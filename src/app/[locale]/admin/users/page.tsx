'use client';
import type { UserDto } from '@/types';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { getUsers } from '@/actions/server/users';
import Edit from '@/assets/icons/features/admin-edit.svg';
import Bin from '@/assets/icons/features/bin.svg';
import { ManagerButton } from '@/components';
import { Table } from '@/components/basics/Table';

export default function AdminUsersList() {
  const [users, setUsers] = useState<UserDto[]>([]);

  useEffect(() => {
    getUsers().then((res) => {
      console.log(res.data?.content);
      setUsers(res.data ? res.data.content : []);
    });
  }, []);

  return (
    <div className="px-10 py-5">
      <div className="flex w-full items-center justify-between py-3">
        <h2 className="text-xl font-bold text-royalBlue">Users list</h2>
        <ManagerButton content="Upload users list" icon={<IoMdAdd />} />
      </div>
      <hr className="w-full" />
      <div className="w-full py-4 pb-10">
        {users.length > 0 && (
          <Table
            data={users.map((user, index) => ({
              'order': index + 1,
              'Full name': `${user.profile?.familyName || ''} ${
                user.profile?.middleName || ''
              } ${user.profile?.lastName || ''}`,
              'E-mail': user.email,
              'Date of birth': user.profile?.dob,
              'Username': user.username,
              'Role': user.role,
              'Status': user.enabled
                ? (
                    <span className="font-bold text-[#17C104]">Active</span>
                  )
                : (
                    <span className="font-bold text-[#FF0000]">Inactive</span>
                  ),
              'Feature': (
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="rounded-lg bg-[#2A3862] p-2 text-xs text-white"
                  >
                    <Image src={Edit} width={20} height={20} alt="" className="size-4 max-w-none" />
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-[#2A3862] px-2 text-xs text-white"
                  >
                    <Image src={Bin} width={20} height={20} alt="" className="size-4 max-w-none" />
                  </button>
                </div>
              ),
            }))}
          />
        )}
      </div>
    </div>
  );
}
