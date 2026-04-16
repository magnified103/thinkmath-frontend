"use client";

import type { User } from "@/types";
import type {
  ClassMemberCreateDto,
  ClassMemberDto,
} from "@/types/classes/member";
import { Avatar } from "flowbite-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { GrView } from "react-icons/gr";
import { IoMdAdd } from "react-icons/io";
import { addMember, getMembers } from "@/actions/server/classes";
import { getUserById } from "@/actions/server/user";
import DeleteIcon from "@/assets/icons/common/delete.svg";
import {
  ManagerButton,
  Modal,
  ModalUploadImmediately,
  SelectCustom,
} from "@/components";
import { Pagination } from "@/components/ui/pagination";
import { classRoleOptions } from "@/types/classes";
import { showError, showMessageSuccess } from "@/utils";
import { InputSearchUser } from "../Contest/InputSearchUser";

const ParticipantsTable = ({ classId }: { classId: string }) => {
  const [participants, setParticipants] = useState<ClassMemberDto[]>([]);
  const [toggleModal, setToggleModal] = useState<boolean>(false);
  const [isUploadMember, setIsUploadMember] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [member, setMember] = useState<ClassMemberCreateDto | null>(null);
  const [memberInfo, setMemberInfo] = useState<User | null>(null);

  useEffect(() => {
    getMembers(classId).then((res) => {
      setParticipants(res.data ? res.data.content : []);
      setTotalPages(res.data ? res.data.totalPages : 0);
    });
  }, [classId, currentPage]);

  const handleAddMember = () => {
    if (member) {
      addMember(member)
        .then((res) => {
          if (res.data) {
            getMembers(classId).then((res) => {
              setParticipants(res.data ? res.data.content : []);
              setTotalPages(res.data ? res.data.totalPages : 0);
              setMember(null);
              setToggleModal(false);
            });
          }
        })
        .catch(() => {
          showError("Failed to add member.");
        });
    } else {
      showError("Please select a user and role before adding.");
      setToggleModal(false);
    }
  };

  return (
    <div className="w-full">
      <ModalUploadImmediately
        isOpen={isUploadMember}
        folderName="upload-member-class"
        onClose={() => setIsUploadMember(false)}
        classId={classId}
        type=".xlsx"
        setResult={(data) => {
          if (data) {
            setIsUploadMember(false);
            showMessageSuccess("Successfully");
            window.location.reload();
          }
        }}
      />
      {toggleModal && (
        <Modal
          isOpen={toggleModal}
          onClose={() => setToggleModal(false)}
          title="Add Participant"
        >
          <div className="flex gap-2">
            <InputSearchUser
              className="w-full"
              placeholder="Search user"
              onChange={(user) => {
                setMember(prev => ({
                  ...prev,
                  classId,
                  role: prev
                    ? prev.role
                    : ("STUDENT" as ClassMemberCreateDto["role"]),
                  userId: user ? user.id : "",
                }));
              }}
            />
            <SelectCustom
              options={classRoleOptions}
              placeholder="Role"
              onChange={role =>
                setMember(prev =>
                  prev
                    ? {
                        userId: prev.userId,
                        classId: prev.classId,
                        role: Array.isArray(role)
                          ? (role[0] as ClassMemberCreateDto["role"])
                          : (role as ClassMemberCreateDto["role"]),
                      }
                    : {
                        userId: "",
                        classId,
                        role: Array.isArray(role)
                          ? (role[0] as ClassMemberCreateDto["role"])
                          : (role as ClassMemberCreateDto["role"]),
                      }
                )}
              singleSelect
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-4 py-2 text-white"
              onClick={handleAddMember}
            >
              Add member
            </button>
          </div>
        </Modal>
      )}
      <div className="flex w-full justify-between">
        <div className="w-3/4 overflow-auto rounded-b-[30px] rounded-t-[13px] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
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
                  Full name
                </th>
                <th
                  scope="col"
                  className="border-r-[0.37px] border-black/50 px-6 py-3 text-base font-medium tracking-wider"
                >
                  Role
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
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-x divide-y divide-gray-200 bg-white">
              {participants?.map((item, index) => (
                <tr
                  key={item.member.id}
                  className={index % 2 === 0 ? "" : "bg-[#EDEDED]"}
                >
                  <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                    {index + 1}
                  </td>
                  <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                    {`${item.member.profile?.familyName} ${item.member.profile?.middleName} ${item.member.profile?.lastName}`}
                  </td>
                  <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                    {item.role}
                  </td>
                  <td className="whitespace-nowrap border-r-[0.37px] border-black/50 px-6 py-4 text-center">
                    {item.score}
                  </td>
                  <td className="flex justify-center gap-4 whitespace-nowrap px-6 py-4">
                    <button
                      type="button"
                      className="flex size-5 items-center justify-center rounded bg-[#2A3862] p-0.5 text-lg text-white"
                      onClick={() => {
                        getUserById(item.member.id).then((res) => {
                          if (res.data) {
                            setMemberInfo(res.data);
                          }
                        });
                      }}
                    >
                      <GrView />
                    </button>
                    <button
                      type="button"
                      className="size-5 rounded bg-[#2A3862] p-1"
                    >
                      <Image src={DeleteIcon} alt="Delete" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2">
          <ManagerButton
            content="Add Participant"
            onClick={() => {
              setToggleModal(true);
            }}
            icon={<IoMdAdd />}
          />
          <ManagerButton
            content="Upload Participants"
            onClick={() => {
              setIsUploadMember(true);
            }}
            icon={<IoMdAdd />}
          />
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>

      <Modal
        isOpen={!!memberInfo}
        onClose={() => setMemberInfo(null)}
        title="Participant Information"
      >
        <div className="flex flex-col items-center gap-6">
          {/* Avatar Section with Status Ring */}
          <div className="flex flex-col items-center gap-4">
            <div
              className={`rounded-full p-1 ${
                memberInfo?.enabled
                  ? "bg-gradient-to-br from-green-400 to-green-500"
                  : "bg-gradient-to-br from-red-400 to-red-500"
              }`}
            >
              <Avatar
                img={memberInfo?.profile?.avatar || "/images/teacher.png"}
                size="xl"
                rounded
                className="ring-0"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800">
                {memberInfo &&
                  `${memberInfo.profile?.familyName} ${memberInfo.profile?.middleName} ${memberInfo.profile?.lastName}`}
              </h3>
              <p className="text-sm text-gray-500">
                @
                {memberInfo?.username}
              </p>
              <p className="mt-1 text-xs font-semibold">
                <span
                  className={`inline-block ${
                    memberInfo?.enabled ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {memberInfo?.enabled ? "● Active" : "● Inactive"}
                </span>
              </p>
            </div>
          </div>

          {/* Information Card */}
          <div className="w-full space-y-2 rounded-xl bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-5">
            <div className="flex items-center justify-between border-b border-blue-200 pb-3">
              <span className="text-sm font-semibold text-gray-700">
                Email:
              </span>
              <span className="text-sm text-gray-800">
                {memberInfo?.email || "N/A"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-blue-200 pb-3">
              <span className="text-sm font-semibold text-gray-700">
                Username:
              </span>
              <span className="text-sm text-gray-800">
                {memberInfo?.username || "N/A"}
              </span>
            </div>

            {memberInfo?.profile?.dob && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Date of Birth:
                </span>
                <span className="text-sm text-gray-800">
                  {new Date(memberInfo.profile.dob).toLocaleDateString()}
                </span>
              </div>
            )}

            {memberInfo?.profile?.phoneNumber && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Phone:
                </span>
                <span className="text-sm text-gray-800">
                  {memberInfo.profile.phoneNumber}
                </span>
              </div>
            )}

            {memberInfo?.profile?.familyName && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Family Name:
                </span>
                <span className="text-sm text-gray-800">
                  {memberInfo.profile.familyName}
                </span>
              </div>
            )}

            {memberInfo?.profile?.middleName && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Middle Name:
                </span>
                <span className="text-sm text-gray-800">
                  {memberInfo.profile.middleName}
                </span>
              </div>
            )}

            {memberInfo?.profile?.lastName && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Last Name:
                </span>
                <span className="text-sm text-gray-800">
                  {memberInfo.profile.lastName}
                </span>
              </div>
            )}

            {memberInfo?.role && (
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Role:
                </span>
                <span className="inline-block rounded-full bg-indigo-200 px-3 py-1 text-xs font-bold text-indigo-700">
                  {memberInfo.role}
                </span>
              </div>
            )}

            {memberInfo?.profile?.school && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  School:
                </span>
                <span className="text-sm text-gray-800">
                  {memberInfo.profile.school}
                </span>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ParticipantsTable };
