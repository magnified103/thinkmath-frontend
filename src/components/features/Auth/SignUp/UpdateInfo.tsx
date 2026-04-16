import type { RoleType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import { z } from "zod";
import { updateUserInfo } from "@/actions/server/user";
import {
  ButtonSubmit,
  DatePicker,
  Form,
  FormControl,
  FormLabel,
  GroupRadio,
  Input,
  SelectCustom,
} from "@/components/basics";
import { DATE_FORMAT, ROLE } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";

type UpdateInfoProps = {
  className?: string;
  onSuccessCallback?: () => void;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const optionLevels = Array.from({ length: 12 }, (_, i) => ({
  label: `Grade ${i + 1}`,
  value: (i + 1).toString(),
}));

function UpdateInfo({
  className,
  onSuccessCallback,
  setLoading,
}: UpdateInfoProps) {
  const intl = useIntl();
  const { setUser } = useProfileDetailStore();
  const schemaUpdateInfo = z.object({
    fullName: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    username: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    phone: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" }))
      .regex(
        /^\+?[0-9\s-]{10,15}$/,
        intl.formatMessage({ id: "common.validate.phone" })
      )
      .refine(phone => phone.replace(/\D/g, "").length >= 10, {
        message: intl.formatMessage({ id: "common.validate.min_phone" }),
      }),
    birthday: z.union([z.date(), z.null()]),
    school: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    role: z.string(),
  });

  const optionRole = useMemo(
    () => [
      {
        label: intl.formatMessage({ id: "sign_up.modal.label.teacher" }),
        value: ROLE.TEACHER,
      },
      {
        label: intl.formatMessage({ id: "sign_up.modal.label.student" }),
        value: ROLE.USER,
      },
    ],
    [intl]
  );

  const form = useForm({
    resolver: zodResolver(schemaUpdateInfo),
    defaultValues: {
      fullName: "",
      username: "",
      phone: "",
      birthday: new Date(),
      school: "",
      grade: [],
      role: ROLE.USER,
    },
  });

  const handleUpdate = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);
      const values = form.getValues();
      const userInfo = {
        username: values.username,
        profile: {
          dob: values?.birthday?.toISOString() ?? null,
          fullName: values.fullName,
          school: values.school,
          phoneNumber: values.phone,
          grade: Number(values.grade[0]),
          avatar:
            "https://cdn.kona-blue.com/upload/kona-blue_com/post/images/2024/09/20/470/avatar-anh-em-be-cute-1.jpg",
        },
        role: values.role as RoleType,
      };

      const res = await updateUserInfo(userInfo);
      console.log(res);
      if (
        (res?.data as any).error === undefined ||
        (res?.data as any).error === "" ||
        (res?.data as any).error === null
      ) {
        setUser(res.data);
        onSuccessCallback?.();
        showMessageSuccess(
          intl.formatMessage({
            id: "common.message.success",
          })
        );
      } else {
        showError(
          intl.formatMessage({
            id: (res?.data as any).error,
          })
        );
      }
    } catch (error: any) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("", className)}>
      <Form form={form} className="mt-4 w-full">
        <FormControl
          name="fullName"
          label={
            <span className="text-lg font-medium">
              {intl.formatMessage({
                id: "sign_up.modal.label.fullname",
              })}
            </span>
          }
        >
          <Input />
        </FormControl>
        <div className="flex gap-4 max-md:flex-col max-md:gap-0">
          <div className="w-1/2 max-md:w-full">
            <FormLabel>
              <span>
                {intl.formatMessage({
                  id: "sign_up.modal.label.username",
                })}
              </span>
            </FormLabel>
            <Controller
              name="username"
              control={form.control}
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={(e) => {
                    const cleanValue = e.target.value.replace(/\s/g, "");
                    field.onChange(cleanValue);
                  }}
                />
              )}
            />
          </div>
          <FormControl
            name="phone"
            classNameContainer="w-1/2 max-md:w-full"
            label={
              <span>
                {intl.formatMessage({
                  id: "sign_up.modal.label.phone",
                })}
              </span>
            }
          >
            <Input />
          </FormControl>
        </div>
        <div className="flex gap-4 max-md:flex-col max-md:gap-0">
          <FormControl
            name="birthday"
            classNameContainer="w-1/2 max-md:w-full"
            label={
              <span>
                {intl.formatMessage({
                  id: "sign_up.modal.label.dob",
                })}
              </span>
            }
          >
            <DatePicker maxDate={new Date()} dateFormat={DATE_FORMAT.DMY} />
          </FormControl>
          <FormControl
            name="school"
            classNameContainer="w-1/2 max-md:w-full"
            label={
              <span>
                {intl.formatMessage({
                  id: "sign_up.modal.label.school",
                })}
              </span>
            }
          >
            <Input />
          </FormControl>
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <div>
            <FormLabel className="text-lg font-medium">Level</FormLabel>
            <Controller
              name="grade"
              control={form.control}
              render={({ field }) => (
                <SelectCustom
                  singleSelect
                  options={optionLevels}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
          <div></div>
        </div>
        <FormControl
          name="role"
          label={
            <span className="text-lg font-medium">
              {intl.formatMessage({
                id: "sign_up.modal.label.role",
              })}
            </span>
          }
        >
          <GroupRadio
            options={optionRole}
            className="grid grid-cols-1 gap-0 max-sm:gap-4 sm:grid-cols-2"
          />
        </FormControl>
      </Form>
      <ButtonSubmit
        className="m-auto mt-2 w-fit bg-amberGold py-3"
        classNameText="text-black"
        name={intl.formatMessage({
          id: "common.button.start_with_think_math",
        })}
        onClick={handleUpdate}
      />
    </div>
  );
}

export { UpdateInfo };
