"use client";

import type { UserDto } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { z } from "zod";

import { createUser } from "@/actions/server/user/createUser";
import {
  Button,
  DatePicker,
  Form,
  FormControl,
  Input,
  InputPassword,
  SelectCustom,
  Textarea,
} from "@/components/basics";
import { EditImage } from "@/components/features/Contest/EditImageContest";
import { ROLE } from "@/constants";
import { showError, showMessageSuccess } from "@/utils";
import { UserCreatedModal } from "./UserCreatedModal";

const createUserSchema = z
  .object({
    username: z
      .string()
      .min(1, "Username is required")
      .min(3, "Username must be at least 3 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/\d/, "Password must contain at least one number")
      .regex(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
      .refine(value => !/\s/.test(value), {
        message: "Password cannot contain spaces",
      }),
    confirmPassword: z.string().min(1, "Password confirmation is required"),
    role: z.string().min(1, "Role is required"),
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(2, "Full name must be at least 2 characters"),
    gender: z.enum(["MALE", "FEMALE"]),
    dob: z.union([z.date(), z.null()]).optional(),
    phoneNumber: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^\+?[0-9\s-]{10,15}$/, "Invalid phone number"),
    grade: z.coerce
      .number()
      .int()
      .min(1, "Grade must be between 1 and 12")
      .max(12, "Grade must be between 1 and 12")
      .optional(),
    school: z.string().optional(),
    description: z.string().optional(),
    favorites: z.string().optional(),
    avatar: z.string().optional(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type CreateUserFormData = z.infer<typeof createUserSchema>;

type CreateUserFormProps = {
  onSuccess?: () => void;
};

export const CreateUserForm = ({ onSuccess }: CreateUserFormProps) => {
  const intl = useIntl();
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [createdUser, setCreatedUser] = useState<UserDto | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const form = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      fullName: "",
      gender: "MALE",
      dob: null,
      phoneNumber: "",
      grade: undefined,
      school: "",
      description: "",
      favorites: "",
      avatar: "",
    },
  });

  const roleOptions = [
    { label: "Student", value: ROLE.USER },
    { label: "Teacher", value: ROLE.TEACHER },
    { label: "Admin", value: ROLE.ADMIN },
  ];

  const genderOptions = [
    { label: "Male", value: "MALE" },
    { label: "Female", value: "FEMALE" },
  ];

  const gradeOptions = Array.from({ length: 12 }, (_, i) => ({
    label: `Grade ${i + 1}`,
    value: `${i + 1}`,
  }));

  const handleSubmit = async () => {
    const isValid = await form.trigger();
    if (!isValid) {
      return;
    }

    try {
      setIsLoading(true);
      const values = form.getValues();

      const favoritesArray = values.favorites
        ? values.favorites.split(",").map(f => f.trim())
        : [];

      const createUserData = {
        username: values.username,
        password: values.password,
        email: values.email,
        role: values.role,
        profile: {
          fullName: values.fullName,
          gender: values.gender,
          dob: values.dob ? values.dob.toISOString() : new Date().toISOString(),
          description: values.description || "",
          school: values.school || "",
          favorites: favoritesArray,
          avatar: values.avatar || "",
          phoneNumber: values.phoneNumber,
          grade: values.grade || 0,
        },
      };

      const response = await createUser(createUserData);

      if (response.data) {
        setCreatedUser(response.data);
        setIsSuccessModalOpen(true);
        showMessageSuccess("User created successfully");
      }
    } catch (error: any) {
      showError(error.message || "Failed to create user");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAnother = () => {
    form.reset({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      fullName: "",
      gender: "MALE",
      dob: null,
      phoneNumber: "",
      grade: undefined,
      school: "",
      description: "",
      favorites: "",
      avatar: "",
    });
    setIsSuccessModalOpen(false);
  };

  return (
    <>
      <Form form={form} className="space-y-6">
        {/* User Account Section */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            Account Information
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="username" label="Username" required>
              <Input placeholder="Enter username" />
            </FormControl>
            <FormControl name="email" label="Email" required>
              <Input type="email" placeholder="Enter email" />
            </FormControl>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="password" label="Password" required>
              <InputPassword placeholder="Enter password" />
            </FormControl>
            <FormControl name="confirmPassword" label="Confirm Password" required>
              <InputPassword placeholder="Confirm password" />
            </FormControl>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="role" label="Role" required>
              <Controller
                name="role"
                control={form.control}
                render={({ field }) => (
                  <SelectCustom
                    options={roleOptions}
                    value={field.value ? [field.value] : []}
                    onChange={value => field.onChange(value[0])}
                    placeholder="Select role"
                    singleSelect
                  />
                )}
              />
            </FormControl>
          </div>
        </div>

        {/* Profile Section */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            Profile Information
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="fullName" label="Full Name" required>
              <Input placeholder="Enter full name" />
            </FormControl>
            <FormControl name="phoneNumber" label="Phone Number" required>
              <Input placeholder="Enter phone number (10-15 digits)" />
            </FormControl>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="gender" label="Gender" required>
              <Controller
                name="gender"
                control={form.control}
                render={({ field }) => (
                  <SelectCustom
                    options={genderOptions}
                    value={field.value ? [field.value] : []}
                    onChange={value => field.onChange(value[0])}
                    placeholder="Select gender"
                    singleSelect
                  />
                )}
              />
            </FormControl>
            <FormControl name="dob" label="Date of Birth">
              <DatePicker />
            </FormControl>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormControl name="grade" label="Grade">
              <Controller
                name="grade"
                control={form.control}
                render={({ field }) => (
                  <SelectCustom
                    options={gradeOptions}
                    value={field.value ? [String(field.value)] : []}
                    onChange={value => field.onChange(value[0] ? Number(value[0]) : undefined)}
                    placeholder="Select grade"
                    singleSelect
                  />
                )}
              />
            </FormControl>
            <FormControl name="school" label="School">
              <Input placeholder="Enter school name" />
            </FormControl>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4">
            <FormControl name="favorites" label="Favorites (comma-separated)">
              <Textarea placeholder="Enter favorites separated by commas" />
            </FormControl>
            <FormControl name="description" label="Description">
              <Textarea placeholder="Enter description" />
            </FormControl>
          </div>
        </div>

        {/* Avatar Section */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            Avatar
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              {form.watch("avatar")
                ? (
                    <div className="flex items-center gap-4">
                      <div className="relative size-20">
                        <Image
                          src={form.watch("avatar") || "/images/avatar.svg"}
                          alt="Avatar preview"
                          fill
                          className="rounded-lg object-cover"
                        />
                      </div>
                      <div>
                        <p className="mb-2 text-sm text-gray-700">Avatar uploaded</p>
                        <button
                          type="button"
                          onClick={() => {
                            form.setValue("avatar", "");
                          }}
                          className="text-sm font-medium text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )
                : (
                    <p className="text-sm text-gray-500">No avatar selected</p>
                  )}
            </div>
            <Button
              name="Upload Avatar"
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600"
            />
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-center gap-4 pt-6">
          <Button
            name="Create User"
            onClick={handleSubmit}
            disable={isLoading}
            className="bg-green-500 px-8 hover:bg-green-600"
          />
          <Button
            name="Reset"
            onClick={() => form.reset()}
            className="bg-gray-400 px-8 hover:bg-gray-500"
          />
        </div>
      </Form>

      {/* Avatar Upload Modal */}
      <EditImage
        isOpen={isUploadModalOpen}
        folderName="avatar"
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={(url) => {
          form.setValue("avatar", url);
          setIsUploadModalOpen(false);
          showMessageSuccess("Avatar uploaded successfully");
        }}
        avatar={form.watch("avatar")}
      />

      {/* Success Modal */}
      <UserCreatedModal
        isOpen={isSuccessModalOpen}
        user={createdUser}
        onClose={() => setIsSuccessModalOpen(false)}
        onCreateAnother={handleCreateAnother}
      />
    </>
  );
};
