"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { z } from "zod";
import { updateProfile } from "@/actions/server/profile/updateProfile";
import { updatePassword } from "@/actions/server/users";
import EditIcon from "@/assets/icons/common/edit.svg";
import VLineIcon from "@/assets/icons/common/v-line.svg";
import BagIcon from "@/assets/icons/profile/bag.svg";
import SchoolIcon from "@/assets/icons/profile/school.svg";
import FacebookIcon from "@/assets/icons/socialNetwork/facebook.svg";
import {
  Form,
  FormControl,
  GroupRadio,
  Input,
  InputPassword,
  Modal,
} from "@/components/basics";
import { EditImage } from "@/components/features/Contest/EditImageContest";
import { ROLE, SEVER_ACTION_KIND } from "@/constants";
import { useHeaderHeight } from "@/hooks";
import { useProfileDetailStore } from "@/stores/profile.store";
import { UpdatePasswordSchema } from "@/types";
import { showError, showMessageSuccess } from "@/utils";

type Tab = "info" | "class" | "achievement" | "secure";

export default function Page() {
  const height = useHeaderHeight();
  const [activeTab, setActiveTab] = useState<Tab>("info");
  const [onAvatarChange, setOnAvatarChange] = useState(false);
  const { user, setUser } = useProfileDetailStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangePassword, setIsChangePassword] = useState(false);
  const intl = useIntl();

  const schemaUpdateInfo = z.object({
    email: z
      .string()
      .email(intl.formatMessage({ id: "common.validate.email" }))
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    fullName: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    avatarUrl: z.string(),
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
    gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  });

  const fullName = user?.profile
    ? `${user.profile.familyName} ${user.profile.middleName} ${user.profile.lastName}`
    : "";

  const form = useForm({
    resolver: zodResolver(schemaUpdateInfo),
  });

  const updatePasswordForm = useForm({
    resolver: zodResolver(UpdatePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (user) {
      // Set the form values after user is available
      form.setValue("email", user?.email || "");
      form.setValue("fullName", fullName);
      form.setValue("avatarUrl", user?.profile?.avatar || "");
      form.setValue("phone", user?.profile?.phoneNumber || "");
      form.setValue("gender", user?.profile?.gender || "MALE");
    }
  }, [user, form, fullName]);

  const optionsGender = [
    {
      label: "Male",
      value: "MALE",
    },
    {
      label: "Female",
      value: "FEMALE",
    },
  ];

  const handleSubmit = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      const values = form.getValues();

      const gender = values.gender === "OTHER" ? null : values.gender;
      const userInfo = {
        email: values.email,
        profile: {
          fullName: values.fullName,
          phoneNumber: values.phone,
          avatar: values.avatarUrl,
          gender,
        },
      };

      const res = await updateProfile(userInfo);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        setUser(res.data);
        showMessageSuccess(
          intl.formatMessage({
            id: "common.message.success",
          })
        );
      } else {
        showError(
          intl.formatMessage({
            id: "common.errors.500",
          })
        );
      }
    } catch (error: any) {
      showError(error.message);
    } finally {
      setIsEditing(false);
    }
  };

  const handleSubmitPassword = async () => {
    const isValid = await updatePasswordForm.trigger();

    if (!isValid) {
      return;
    }

    try {
      const values = updatePasswordForm.getValues();
      console.log(values);

      const res = await updatePassword(values);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: "common.message.success",
          })
        );
        window.location.reload();
      }
    } catch (error: any) {
      showError(error.message);
    }
  };
  return (
    <main
      className="flex h-screen w-full flex-col bg-gray-50"
      style={{
        paddingTop: `${height}px`,
      }}
    >
      <EditImage
        isOpen={onAvatarChange}
        onClose={() => setOnAvatarChange(false)}
        folderName="avatar"
        onUploadSuccess={async (avatarUrl) => {
          form.setValue("avatarUrl", avatarUrl);
          form.setValue("email", user?.email || "");
          form.setValue("fullName", fullName);
          form.setValue("phone", user?.profile?.phoneNumber || "");
          form.setValue("gender", user?.profile?.gender || "OTHER");
          const values = form.getValues();
          const gender = values.gender === "OTHER" ? null : values.gender;
          const userInfo = {
            email: values.email,
            profile: {
              fullName: values.fullName,
              phoneNumber: values.phone,
              avatar: values.avatarUrl,
              gender,
            },
          };
          const res = await updateProfile(userInfo);

          if (res?.kind === SEVER_ACTION_KIND.OK) {
            setUser(res.data);
            showMessageSuccess(
              intl.formatMessage({
                id: "common.message.success",
              })
            );
          } else {
            showError(
              intl.formatMessage({
                id: "common.errors.500",
              })
            );
          }

          setOnAvatarChange(false);
        }}
      />
      {/* Banner section */}
      <section className="relative h-80 w-full">
        <Image
          src="/images/profile-bg.png"
          alt=""
          fill
          className="object-cover brightness-75"
        />
        <div className="absolute flex size-full justify-center">
          <div className="container z-10 grid grid-cols-1 gap-6 px-10 lg:grid-cols-4">
            {/* Left column - Avatar */}
            <div className="flex items-center justify-center lg:col-span-1">
              <div className="relative">
                <div className="relative size-48 overflow-hidden rounded-full border-4 border-white">
                  <Image
                    src={user?.profile?.avatar || "/images/avatar.svg"}
                    alt="Profile"
                    fill
                    className="size-full object-cover"
                    onError={e => console.error(e.target)}
                  />
                  <div className="absolute inset-x-0 bottom-1 flex items-center justify-center bg-black/30 p-2">
                    {user?.role !== ROLE.IMPORTED && (
                      <button
                        type="button"
                        className="z-10 flex items-center gap-1 text-xs text-white"
                        onClick={() => {
                          setOnAvatarChange(true);
                        }}
                      >
                        <Image src={EditIcon} alt="" width={16} height={16} />
                        Edit Avatar
                      </button>
                    )}
                  </div>
                </div>
                <div className="absolute -inset-x-4 -bottom-3 -top-8">
                  <Image src="/demo.svg" alt="" fill className="size-full" />
                </div>
              </div>
            </div>

            {/* Right column - User Info */}
            <div className="flex h-full items-center px-4 lg:col-span-3">
              <div className="text-white">
                {/* Breadcrumb */}
                <nav className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <span>Home / Connect With Other</span>
                </nav>

                <h1 className="mb-1 text-4xl font-bold">{fullName}</h1>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full bg-white/20">
                      <Image src={BagIcon} alt="" width={26} height={26} />
                    </div>
                    <span>Student</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full bg-white/20">
                      <Image src={SchoolIcon} alt="" width={36} height={36} />
                    </div>
                    <span>{user?.profile?.school}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="bg-white">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-10 lg:grid-cols-4">
          <div className="lg:col-span-1" />
          <div className="flex lg:col-span-3">
            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className="flex items-center gap-1 px-8 py-4 font-medium text-black transition-colors hover:text-gray-700"
            >
              Information
              {activeTab === "info" && (
                <Image src={VLineIcon} alt="" width={16} height={16} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("class")}
              className="flex items-center gap-1 px-8 py-4 font-medium text-black transition-colors hover:text-gray-700"
            >
              Classes
              {activeTab === "class" && (
                <Image src={VLineIcon} alt="" width={16} height={16} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("achievement")}
              className="flex items-center gap-1 px-8 py-4 font-medium text-black transition-colors hover:text-gray-700"
            >
              Achievements
              {activeTab === "achievement" && (
                <Image src={VLineIcon} alt="" width={16} height={16} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("secure")}
              className="flex items-center gap-1 px-8 py-4 font-medium text-black transition-colors hover:text-gray-700"
            >
              Security
              {activeTab === "secure" && (
                <Image src={VLineIcon} alt="" width={16} height={16} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <section className="container mx-auto flex-1 px-10">
        <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Left Sidebar - Social Links */}
          <div className="h-full lg:col-span-1">
            <div className="h-full bg-[#2A3862] p-4">
              <div className="divide-y divide-[#3D5087]">
                <div className="flex cursor-pointer items-center gap-3 rounded p-3 transition-colors hover:bg-[#374A84]">
                  <div className="flex size-8 items-center justify-center">
                    <Image
                      src="/images/skype.png"
                      alt="Skype"
                      width={32}
                      height={32}
                    />
                  </div>
                  <span className="text-white">Skype Account</span>
                </div>
                <div className="flex cursor-pointer items-center gap-3 rounded p-3 transition-colors hover:bg-[#374A84]">
                  <div className="flex size-8 items-center justify-center">
                    <Image
                      src={FacebookIcon}
                      alt="Facebook"
                      width={32}
                      height={32}
                    />
                  </div>
                  <span className="text-white">Facebook Account</span>
                </div>
                <div className="flex cursor-pointer items-center gap-3 rounded p-3 transition-colors hover:bg-[#374A84]">
                  <div className="flex size-8 items-center justify-center">
                    <Image
                      src="/images/twitter.png"
                      alt="Twitter"
                      width={32}
                      height={32}
                    />
                  </div>
                  <span className="text-white">Twitter Account</span>
                </div>
                <div className="flex cursor-pointer items-center gap-3 rounded p-3 transition-colors hover:bg-[#374A84]">
                  <div className="flex size-8 items-center justify-center">
                    <Image
                      src="/images/pinterest.png"
                      alt="Pinterest"
                      width={32}
                      height={32}
                    />
                  </div>
                  <span className="text-white">Pinterest Account</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Info */}
          {activeTab === "info" && (
            <div className="lg:col-span-3">
              <div className="p-6 pt-10">
                <Form form={form} className="space-y-6">
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">Email</span>
                      {isEditing
                        ? (
                            <FormControl name="email">
                              <Input
                                type="email"
                                placeholder="Email"
                                className="rounded-lg border text-base font-light"
                                value={form.getValues("email")}
                              />
                            </FormControl>
                          )
                        : (
                            <span className="mb-4 font-light">{user?.email}</span>
                          )}
                    </div>
                  </div>
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">
                        Account Type
                      </span>
                      <span className="mb-4 py-3.5 font-light">Student</span>
                    </div>
                  </div>
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">Name</span>
                      {isEditing
                        ? (
                            <FormControl name="fullName">
                              <Input
                                type="text"
                                value={form.getValues("fullName")}
                                placeholder="Name"
                                className="rounded-lg border text-base font-light"
                              />
                            </FormControl>
                          )
                        : (
                            <span className="mb-4 font-light ">{fullName}</span>
                          )}
                    </div>
                  </div>
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">
                        Phone number
                      </span>
                      {isEditing
                        ? (
                            <FormControl name="phone">
                              <Input
                                type="tel"
                                placeholder="Phone number"
                                value={form.getValues("phone")}
                                className="rounded-lg border text-base font-light"
                              />
                            </FormControl>
                          )
                        : (
                            <span className="mb-4 font-light">
                              {user?.profile?.phoneNumber}
                            </span>
                          )}
                    </div>
                  </div>
                  <div className="">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">Gender</span>
                      {isEditing
                        ? (
                            <div>
                              <FormControl name="gender">
                                <GroupRadio
                                  disabled={user?.role === ROLE.IMPORTED}
                                  options={optionsGender}
                                  className="flex gap-6"
                                />
                              </FormControl>
                            </div>
                          )
                        : (
                            <span className="mb-4 font-light">
                              {user?.profile?.gender || ""}
                            </span>
                          )}
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-2">
                    {user?.role !== ROLE.IMPORTED && (
                      <button
                        type="button"
                        onClick={
                          isEditing ? handleSubmit : () => setIsEditing(true)
                        }
                        className="flex items-center gap-2 rounded-lg bg-[#FFB23F] px-4 py-2 text-white transition-colors hover:bg-[#f0a633]"
                      >
                        <Image src={EditIcon} alt="" width={16} height={16} />
                        {isEditing ? "Save" : "Edit"}
                      </button>
                    )}
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-lg bg-[#FFB23F] px-4 py-2 text-white transition-colors hover:bg-[#f0a633]"
                      onClick={() => setIsChangePassword(true)}
                    >
                      <span className="font-light">Change password</span>
                    </button>
                  </div>
                </Form>
              </div>
            </div>
          )}

          {isChangePassword && (
            <Modal
              isOpen={isChangePassword}
              onClose={() => setIsChangePassword(false)}
            >
              <div className="lg:col-span-3">
                <Form form={updatePasswordForm} className="space-y-6 p-6 pt-10">
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">
                        Old Password
                      </span>
                      <FormControl name="oldPassword">
                        <InputPassword
                          placeholder="*******"
                          className="rounded-lg border text-base font-light"
                          value={form.getValues("oldPassword")}
                        />
                      </FormControl>
                    </div>
                  </div>
                  <div className="border-b">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">
                        New Password
                      </span>
                      <FormControl name="newPassword">
                        <InputPassword
                          placeholder="*******"
                          className="rounded-lg border text-base font-light"
                          value={form.getValues("newPassword")}
                        />
                      </FormControl>
                    </div>
                  </div>
                  <div className="">
                    <div className="mr-10 flex items-center justify-between">
                      <span className="mb-4 py-3.5 font-medium">
                        Confirm New Password
                      </span>
                      <FormControl name="confirmPassword">
                        <InputPassword
                          placeholder="*******"
                          className="rounded-lg border text-base font-light"
                          value={form.getValues("confirmPassword")}
                        />
                      </FormControl>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSubmitPassword}
                      className="mr-10 flex items-center gap-2 rounded-lg bg-[#FFB23F] px-4 py-2 text-white transition-colors hover:bg-[#f0a633]"
                    >
                      <Image src={EditIcon} alt="" width={16} height={16} />
                      Update Password
                    </button>
                  </div>
                </Form>
              </div>
            </Modal>
          )}
        </div>
      </section>
    </main>
  );
}
