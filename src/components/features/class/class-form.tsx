"use client";

import type { RoleType, User } from "@/types";
import type { ClassCreateDto, ClassUpdateDto } from "@/types/classes";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";

import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import {
  createClasses,
  editClasses,
  getClassById,
  getMembers,
} from "@/actions/server/classes";
import {
  BackButton,
  Button,
  Checkbox,
  DatePicker,
  Form,
  FormControl,
  FormLabel,
  Input,
  LoadingContainer,
  ModalUploadImmediately,
  SelectCustom,
  Textarea,
} from "@/components/basics";
import { Table } from "@/components/basics/Table";
import {
  EditImage,
  UploadPlaceholder,
} from "@/components/features/Contest/EditImageContest";
import { InputSearchUser } from "@/components/features/Contest/InputSearchUser";
import { Pagination } from "@/components/ui/pagination";
import { DATE_FORMAT } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import {
  ClassCreateSchema,
  ClassRole,
  classRoleOptions,
} from "@/types/classes";
import { showError, showMessageSuccess } from "@/utils";

type Props = {
  id?: string;
};

const ClassForm = ({ id }: Props) => {
  const { user } = useProfileDetailStore();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUploadMember, setIsUploadMember] = useState(false);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [role, setRole] = useState<string[]>([]);
  const [listParticipants, setListParticipants] = useState<User[]>([]);

  const intl = useIntl();
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 20;
  const totalPages = Math.ceil(listParticipants.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedParticipants = listParticipants.slice(startIndex, endIndex);

  const form = useForm({
    resolver: zodResolver(ClassCreateSchema),
    defaultValues: {
      name: "",
      avatar: undefined,
      description: "",
      studentCount: 0,
      isPublic: true,
      isArchived: false,
      startedAt: new Date().toISOString(), // vì schema yêu cầu string dạng date ISO
      endedAt: new Date(new Date().getTime() + 60000).toISOString(),
      cost: 0,
      ownerId: "",
    },
  });

  const [resetSearch, setResetSearch] = useState(false);
  const [member, setMember] = useState<User>();

  const addMember = () => {
    if (!member) {
      return;
    }

    setListParticipants((prev) => {
      const exists = prev.some(m => m.id === member.id);

      if (exists) {
        return prev;
      }

      return [...prev, { ...member, role: role[0] as RoleType }];
    });
    setRole([]);
    setResetSearch(!resetSearch);
  };

  const canAddMember = useMemo(() => {
    return !role[0] || !member;
  }, [member, role]);

  const deleteMember = (userId: string) => {
    setListParticipants(prev =>
      prev.filter((member) => {
        return member.id !== userId;
      })
    );
  };

  const fillData = useCallback(async () => {
    if (!id) {
      return;
    }

    setIsLoading(true);

    try {
      const [resClass, resParticipant] = await Promise.all([
        getClassById(id),
        getMembers(id),
      ]);

      // Handle participant data
      if (resParticipant.data?.content) {
        const participantData = resParticipant.data.content.map((item) => {
          const user: User = {
            ...item.member,
            createdatutc: item.createdAtUTC,
            updatedatutc: item.updatedAtUTC,
            role: item.role as RoleType,
          };
          return user;
        });
        setListParticipants(participantData);
      }

      // Handle class data
      if (resClass.data) {
        const currentClass = {
          ...resClass.data,
          startedAt: new Date(resClass.data.startedAt).toISOString(),
          endedAt: new Date(resClass.data.endedAt).toISOString(),
        };
        Object.entries(currentClass).forEach(([key, value]) => {
          form.setValue(key as any, value);
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      // Add proper error handling here (e.g., show toast notification)
    } finally {
      setIsLoading(false);
    }
  }, [id, form]);

  useEffect(() => {
    fillData();
  }, [fillData]);

  if (!user) {
    return null; // Hoặc có thể hiển thị một thông báo lỗi nếu người dùng không được xác thực
  }

  const createData = () => {
    const values = form.getValues();
    const allParticipants = listParticipants.map(member => ({
      memberId: member.id,
      role: member.role as ClassRole,
      score: 0,
    }));

    console.log("values", values);

    const classCreateDto: ClassCreateDto = {
      ...values,
      ownerId: user?.id,
      startedAt: new Date(values.startedAt),
      endedAt: new Date(values.endedAt),
      studentCount: listParticipants.length,
    };

    return {
      classCreateDto,
      classMemberInitDtos: [
        {
          memberId: user?.id ?? "",
          role: ClassRole.TEACHER,
          score: 0,
        },
        ...allParticipants,
      ],
    };
  };

  const updateData = () => {
    const values = form.getValues();

    console.log("values", values);

    const classUpdateDto: ClassUpdateDto = {
      ...values,
      startedAt: new Date(values.startedAt),
      endedAt: new Date(values.endedAt),
      studentCount: listParticipants.length,
    };

    return {
      classUpdateDto,
      members: listParticipants.map(member => ({
        memberId: member.id,
        role: member.role as ClassRole,
        score: 0,
      })),
    };
  };

  const handleEdit = async () => {
    form.setValue("ownerId", user.id);
    console.log("form.getValues()", form.getValues());
    try {
      // const isValid = await form.trigger();

      if (!id) {
        return;
      }
      setIsLoading(true);
      const req = updateData();

      const res = await editClasses(id, req as any);
      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      router.push(`/teacher/classes/${id}`);
    } catch {
      showError(
        intl.formatMessage({
          id: "common.errors.500",
        })
      );
    }
  };

  const handleCreate = async () => {
    form.setValue("ownerId", user.id);
    console.log("form.getValues()", form.getValues());
    try {
      const isValid = await form.trigger();

      if (!isValid) {
        return;
      }
      setIsLoading(true);

      const contest = createData();

      const res = await createClasses(contest);
      if (!res?.data?.id) {
        return;
      }

      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      router.push(`/teacher/classes/${res?.data?.id}`);
    } catch {
      showError(
        intl.formatMessage({
          id: "common.errors.500",
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoadingContainer
      loading={isLoading}
      className="md:w-11/12 lg:w-11/12 xl:w-11/12"
    >
      <ModalUploadImmediately
        isOpen={isUploadMember}
        folderName="upload-member-class"
        onClose={() => setIsUploadMember(false)}
        classId={id}
        type=".xlsx"
        setResult={(data) => {
          if (data) {
            setIsUploadMember(false);
            showMessageSuccess("Successfully");
            window.location.reload();
          }
        }}
      />

      <div className="mx-auto mt-4 w-[90%]">
        <BackButton />
      </div>

      <div className="mx-auto mt-4 w-[90%] rounded-3xl border bg-white p-8 shadow-xl">
        <span className="text-3xl font-bold">
          {id ? `Edit class` : "Create a class"}
        </span>
        <div className="my-3 h-px w-full bg-black/50"></div>
        <button
          type="button"
          className="relative size-40 min-w-40 cursor-pointer rounded-md"
          onClick={() => setIsOpenModal(true)}
        >
          {form.getValues("avatar")
            ? (
                <Image
                  className="rounded-md object-cover"
                  src={form.getValues("avatar") || ""}
                  alt="Avatar"
                  fill
                />
              )
            : (
                <UploadPlaceholder />
              )}
        </button>
        <Form form={form} className="mt-4 w-full">
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2">
              <FormControl
                name="name"
                label={<span className="text-lg font-medium">Class name</span>}
              >
                <Input />
              </FormControl>
            </div>

            <FormControl
              name="cost"
              label={<span className="text-lg font-medium">Cost</span>}
            >
              <Input />
            </FormControl>
          </div>

          <FormControl
            name="description"
            label={
              <span className="text-lg font-medium">Class Description</span>
            }
          >
            <Textarea />
          </FormControl>

          <div className="grid grid-cols-3 gap-8">
            <FormControl
              name="startedAt"
              label={<span className="text-lg font-medium">Start time</span>}
            >
              <DatePicker dateFormat={DATE_FORMAT.DMY_SPLIT_HM} showTimeInput />
            </FormControl>
            <FormControl
              name="endedAt"
              label={<span className="text-lg font-medium">End time</span>}
            >
              <DatePicker
                dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                minDate={new Date()}
                showTimeInput
              />
            </FormControl>
          </div>

          <div className="grid grid-cols-3 items-center gap-8">
            <FormControl
              name="isPublic"
              label={<span className="text-lg font-medium">Public Class</span>}
            >
              <Checkbox
                name="isPublic"
                className="w-fit !border-none text-left"
              />
            </FormControl>

            <FormControl
              name="isArchived"
              label={<span className="text-lg font-medium">Archived</span>}
            >
              <Checkbox
                name="isArchived"
                className="w-fit !border-none text-left"
              />
            </FormControl>
          </div>

          <span className="text-2xl font-medium">Add member</span>
          <div className="my-3 h-px w-full bg-black/50"></div>
          <div className="grid grid-cols-2 items-center gap-8">
            <div>
              <FormLabel className="text-lg font-medium">User/Email</FormLabel>
              <InputSearchUser
                placeholder="Search user by email or username"
                resetTrigger={resetSearch}
                onChange={(user: User) => {
                  setMember(user);
                }}
              />
            </div>

            <div>
              <FormLabel className="text-lg font-medium">Role</FormLabel>
              <SelectCustom
                options={classRoleOptions}
                value={role}
                onChange={setRole}
                singleSelect
              />
            </div>
          </div>

          <div className="mt-5 flex h-auto w-full flex-col rounded-xl bg-[#FFFAF0]">
            {listParticipants.length > 0 && (
              <Table
                data={paginatedParticipants.map((participant, index) => ({
                  stt: index + 1,
                  username: participant.username,
                  role: participant.role,
                  action: (
                    <button
                      type="button"
                      onClick={() => {
                        deleteMember(participant.id);
                      }}
                    >
                      Delete
                    </button>
                  ),
                }))}
              />
            )}
          </div>
          <div className="mt-3 flex items-center gap-7">
            <Button
              name="Add member"
              className="rounded-lg"
              onClick={addMember}
              disable={canAddMember}
            />
            {id && (
              <Button
                name="Upload member list"
                className="rounded-lg"
                onClick={() => {
                  setIsUploadMember(true);
                }}
              />
            )}
            {id && (
              <div className="ml-auto mr-10">
                <Pagination
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  totalPages={totalPages}
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <Button
              disable={isLoading}
              onClick={id ? handleEdit : handleCreate}
              name={id ? "Save" : "Create a class"}
              className="mt-4 rounded-lg"
            />
            <Button
              name="Cancel"
              className="mt-4 w-fit rounded-lg border-2 border-amberGold bg-transparent text-amberGold"
              onClick={() => {
                router.push("/teacher/classes");
              }}
            />
          </div>
          {isOpenModal && (
            <Controller
              name="avatar"
              control={form.control}
              render={({ field: { onChange, value } }) => (
                <EditImage
                  isOpen={isOpenModal}
                  avatar={value}
                  folderName="avatar"
                  onUploadSuccess={onChange}
                  onClose={() => setIsOpenModal(false)}
                />
              )}
            />
          )}
        </Form>
      </div>
    </LoadingContainer>
  );
};

export { ClassForm };
