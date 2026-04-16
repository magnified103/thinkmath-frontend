"use client";

import type { User } from "@/types/user/user";
import { useState } from "react";
import { z } from "zod";
import { resetPassword } from "@/actions/server/teachers/reset-password";
import { Input, Modal } from "@/components";
import { InputSearchUser } from "@/components/features/TestBank/InputSearchUser";
import { showError, showMessageSuccess } from "@/utils";

const passwordSchema = z
  .string()
  .min(1, "Password is required")
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/\d/, "Password must contain at least one number")
  .regex(
    /[!@#$%^&*(),.?":{}|<>]/,
    "Password must contain at least one special character"
  )
  .refine(value => !/\s/.test(value), {
    message: "Password cannot contain spaces",
  });

export default function TeacherResetPasswordPage() {
  const [user, setUser] = useState<User | null>(null);
  const [password, setPassword] = useState<{
    newPassword: string;
    confirmPassword: string;
  }>({ newPassword: "", confirmPassword: "" });
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [resetSearch, setResetSearch] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">
          Reset Password
        </h1>
        <p className="text-gray-600">
          Search for a user by email or username to reset their password.
        </p>
      </div>

      <div className="rounded-lg bg-white p-8 shadow-lg">
        <span className="mb-4 block font-medium text-gray-700">
          Select User
        </span>
        <InputSearchUser
          placeholder="Search user by email or username"
          resetTrigger={resetSearch}
          onChange={(user: User) => {
            setUser(user);
          }}
        />
        {user && (
          <div className="mt-6">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800">
              Reset Password for
              {" "}
              <span className="rounded border border-gray-300 bg-gray-100 px-1">
                {user.username}
              </span>
            </h2>
            <div className="space-y-4">
              <div>
                <span className="mb-1 block font-medium text-gray-700">
                  New Password
                </span>
                <Input
                  type="password"
                  value={password.newPassword}
                  onChange={e =>
                    setPassword({ ...password, newPassword: e.target.value })}
                  placeholder="Enter new password"
                />
              </div>
              <div>
                <span className="mb-1 block font-medium text-gray-700">
                  Confirm Password
                </span>
                <Input
                  type="password"
                  value={password.confirmPassword}
                  onChange={e =>
                    setPassword({
                      ...password,
                      confirmPassword: e.target.value,
                    })}
                  placeholder="Confirm new password"
                />
              </div>
              <button
                type="button"
                className="mt-4 rounded-xl bg-amberGold px-4 py-2 text-white hover:bg-limeGreen"
                onClick={() => {
                  if (!password.newPassword || !password.confirmPassword) {
                    showError("Please fill in all password fields!");
                    return;
                  }

                  const validation = passwordSchema.safeParse(
                    password.newPassword
                  );
                  if (!validation.success) {
                    const errors = validation.error.errors;
                    showError(errors[0].message);
                    return;
                  }

                  if (password.newPassword !== password.confirmPassword) {
                    showError("Passwords do not match!");
                    return;
                  }
                  setConfirmModalOpen(true);
                }}
              >
                Reset Password
              </button>
            </div>
          </div>
        )}
      </div>
      <Modal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        title="Confirm Password Reset"
      >
        <p className="mb-4">
          Are you sure you want to reset the password for
          {" "}
          <strong>{user?.username}</strong>
          ?
        </p>
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="rounded-xl bg-gray-300 px-4 py-2 hover:bg-gray-400"
            onClick={() => setConfirmModalOpen(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="rounded-xl bg-amberGold px-4 py-2 text-white hover:bg-limeGreen"
            onClick={() => {
              resetPassword({
                studentId: user!.id,
                newPassword: password.newPassword,
                confirmNewPassword: password.confirmPassword,
              })
                .then(() => {
                  showMessageSuccess("Password reset successfully!");
                })
                .catch((error) => {
                  showError(
                    error?.response?.data?.error ||
                    "An error occurred while resetting the password."
                  );
                });
              setPassword({ newPassword: "", confirmPassword: "" });
              setUser(null);
              setResetSearch(true);
              setConfirmModalOpen(false);
            }}
          >
            Confirm Reset
          </button>
        </div>
      </Modal>
    </div>
  );
}
