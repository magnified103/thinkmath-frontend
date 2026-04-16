'use client';

import type {
  CreateContestParticipantRequest,
  CreateContestRequest,
} from '@/actions/server/contest/createContest';
import type { UpdateParticipantContestRequest } from '@/actions/server/contest/editParticipantContest';
import type { RoleType, User } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import { z } from 'zod';
import {
  createContest,
  createContestParticipant,
  editParticipantContest,
  getContestById,
} from '@/actions/server/contest';
import { getParticipantInContest } from '@/actions/server/participants';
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
} from '@/components/basics';
import { Table } from '@/components/basics/Table';
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS, DATE_FORMAT } from '@/constants';
import { useProfileDetailStore } from '@/stores';
import { showError, showMessageSuccess } from '@/utils';
import { EditImage, UploadPlaceholder } from './EditImageContest';
import { InputSearchUser } from './InputSearchUser';
import { transformDataToForm } from './utils';

type CreateEditContestProps = {
  id?: string;
};

const optionLevels = Array.from({ length: 12 }, (_, i) => ({
  label: `Grade ${i + 1}`,
  value: (i + 1).toString(),
}));

const optionRoles = [
  {
    label: 'PARTICIPANT',
    value: 'PARTICIPANT',
  },
  {
    label: 'ORGANIZER',
    value: 'ORGANIZER',
  },
];

const CreateEditContest = ({ id }: CreateEditContestProps) => {
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const schemaCreateContest = z
    .object({
      name: z.string().min(1, 'Please enter contest name'),
      description: z
        .string()
        .min(1, 'Please describe the rules of the contest.'),
      startedAt: z.date({
        required_error: 'Please select start time',
      }),
      endedAt: z.date({
        required_error: 'Please select end time',
      }),
      publicAt: z.date({
        required_error: 'Please select public time',
      }),
    })
    .refine(data => data.endedAt > data.startedAt, {
      message: 'End time must be after start time',
      path: ['endedAt'],
    })
    .refine(data => data.endedAt > data.publicAt, {
      message: 'End time must be after public time',
      path: ['endedAt'],
    });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isOpenModalUpload, setIsOpenModalUpload] = useState(false);

  const intl = useIntl();
  const [member, setMember] = useState<User>();
  const [role, setRole] = useState<string[]>([]);
  const [listParticipants, setListParticipants] = useState<User[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [resetSearch, setResetSearch] = useState(false);
  const itemsPerPage = 20;
  const totalPages = Math.ceil(listParticipants.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedParticipants = listParticipants.slice(startIndex, endIndex);

  const form = useForm({
    resolver: zodResolver(schemaCreateContest),
    defaultValues: {
      name: '',
      description: '',
      global: false,
      forRevised: false,
      startedAt: new Date(),
      endedAt: new Date(),
      publicAt: new Date(),
      classId: null,
      levels: [],
      thumbnail: '',
    },
  });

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
      }),
    );
  };

  const fillData = useCallback(async () => {
    setIsLoading(true);
    if (!id) {
      return;
    }
    const resContest = await getContestById(id);
    const resParticipant = await getParticipantInContest(id);
    const participantData = resParticipant.data?.content.map((item) => {
      const user: User = {
        ...item.user,
        role: item.role,
      };
      return user;
    });
    if (!participantData) {
      return;
    }
    setListParticipants(participantData);
    const resData = resContest.data;
    if (!resData) {
      return;
    }

    const contest = transformDataToForm(resData);

    Object.entries(contest).forEach(([key, value]) => {
      form.setValue(key as any, value);
    });
    setIsLoading(false);
  }, [id, form]);

  useEffect(() => {
    if (!id) {
      return;
    }
    fillData();
  }, [id, fillData]);

  const createData = () => {
    const values = form.getValues();
    const allParticipants = listParticipants.map(item => ({
      userId: item.id ?? '',
      score: 0,
      role: item.role as 'PARTICIPANT' | 'ORGANIZER',
      active: true,
    }));

    const contest: CreateContestRequest = {
      ...values,
      ownerId: user?.id ?? '',
      startedAt: values.startedAt.toISOString(),
      endedAt: values.endedAt.toISOString(),
      publicAt: values.publicAt.toISOString(),
      classId: !values.classId ? null : values.classId,
      levels: values.levels.map(Number),
      participants: [
        {
          userId: user?.id ?? '',
          score: 0,
          role: 'ORGANIZER',
          active: true,
        },
        ...allParticipants,
      ],
      thumbnail: values.thumbnail,
    };
    return contest;
  };

  const handleEdit = async () => {
    try {
      const isValid = await form.trigger();

      if (!isValid) {
        return;
      }
      setIsLoading(true);
      const contest = createData();

      const dataUpdate: UpdateParticipantContestRequest = {
        contestUpdate: contest,
        participants: contest.participants ?? [],
      };
      const res = await editParticipantContest(id ?? '', dataUpdate);
      showMessageSuccess(
        intl.formatMessage({
          id: 'common.message.success',
        }),
      );
      router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${res?.data?.id}`);
    } catch {
      showError(
        intl.formatMessage({
          id: 'common.errors.500',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      const isValid = await form.trigger();

      if (!isValid) {
        return;
      }
      setIsLoading(true);

      const contest = createData();

      const res = await createContest(contest);
      if (!res?.data?.id) {
        return;
      }

      const contestParticipant: CreateContestParticipantRequest = {
        userId: user?.id ?? '',
        contestId: res?.data?.id,
        score: 0,
        role: 'ORGANIZER',
        active: true,
      };
      await createContestParticipant(contestParticipant);

      showMessageSuccess(
        intl.formatMessage({
          id: 'common.message.success',
        }),
      );
      router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${res?.data?.id}`);
    } catch {
      showError(
        intl.formatMessage({
          id: 'common.errors.500',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <LoadingContainer
      loading={isLoading}
      className="md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
    >
      <ModalUploadImmediately
        isOpen={isOpenModalUpload}
        folderName="upload-member-contest"
        onClose={() => setIsOpenModalUpload(false)}
        contestId={id}
        type=".csv"
        setResult={(data) => {
          if (data) {
            setIsOpenModalUpload(false);
            showMessageSuccess('Successfully');
            window.location.reload();
          }
        }}
      />
      <div className="mx-auto w-[90%]">
        <BackButton />
      </div>
      <div
        className={twMerge(
          'mx-auto mt-4 w-[90%] rounded-3xl border bg-white p-8 shadow-xl',
        )}
      >
        <span className="text-3xl font-bold">
          {id ? `Edit contest` : 'Create a contest'}
        </span>
        <div className="my-3 h-px w-full bg-black/50"></div>
        <button
          type="button"
          className="relative size-40 min-w-40 cursor-pointer rounded-md"
          onClick={() => setIsOpenModal(true)}
        >
          {form.getValues('thumbnail')
            ? (
                <Image
                  className="rounded-md object-cover"
                  src={form.getValues('thumbnail')}
                  alt="Avatar"
                  fill
                />
              )
            : (
                <UploadPlaceholder />
              )}
        </button>
        <Form form={form} className="mt-4 w-full">
          <FormControl
            name="name"
            label={<span className="text-lg font-medium">Contest name</span>}
          >
            <Input />
          </FormControl>
          <FormControl
            name="description"
            label={<span className="text-lg font-medium">Contest rules</span>}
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
            <FormControl
              name="publicAt"
              label={<span className="text-lg font-medium">Public time</span>}
            >
              <DatePicker dateFormat={DATE_FORMAT.DMY_SPLIT_HM} showTimeInput />
            </FormControl>
          </div>

          <div className="grid grid-cols-3 items-center gap-8">
            <div>
              <FormLabel className="text-lg font-medium">Level</FormLabel>
              <Controller
                name="levels"
                control={form.control}
                render={({ field }) => {
                  return (
                    <SelectCustom
                      options={optionLevels}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  );
                }}
              />
            </div>
            <FormControl
              name="global"
              label={
                <span className="text-lg font-medium">Public Contest</span>
              }
            >
              <Checkbox
                name="global"
                className="w-fit !border-none text-left"
              />
            </FormControl>

            <FormControl
              name="forRevised"
              label={<span className="text-lg font-medium">For Revised</span>}
            >
              <Checkbox
                name="forRevised"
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
                options={optionRoles}
                value={role}
                onChange={setRole}
                singleSelect
              />
            </div>
          </div>

          <div className="mt-5 flex h-auto w-full flex-col items-center rounded-xl bg-[#FFFAF0]">
            {listParticipants.length > 0 && (
              <>
                <Table
                  className="w-full"
                  data={paginatedParticipants.map((participant, index) => ({
                    order: startIndex + index + 1,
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
              </>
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
                  setIsOpenModalUpload(true);
                }}
              />
            )}
            {id && (
              <div className="ml-auto mr-10">
                <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
              </div>
            )}
          </div>

          {/* TABLE */}

          <div className="flex items-center justify-between">
            <Button
              onClick={id ? handleEdit : handleCreate}
              name={id ? 'Save' : 'Create a contest'}
              className="mt-4 rounded-lg"
            />
            <Button
              name="Cancel"
              className="mt-4 w-fit rounded-lg border-2 border-amberGold bg-transparent text-amberGold"
              onClick={() => {
                router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
              }}
            />
          </div>
          {isOpenModal && (
            <Controller
              name="thumbnail"
              control={form.control}
              render={({ field: { onChange, value } }) => (
                <EditImage
                  isOpen={isOpenModal}
                  avatar={value}
                  folderName="contest"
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

export { CreateEditContest };
