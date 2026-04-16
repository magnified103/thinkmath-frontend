"use client";

import type { UserDto } from "@/types";
import React from "react";
import { Button, Modal } from "@/components/basics";
import { showMessageSuccess } from "@/utils";

type UserCreatedModalProps = {
  isOpen: boolean;
  user: UserDto | null;
  onClose: () => void;
  onCreateAnother: () => void;
};

export const UserCreatedModal = ({
  isOpen,
  user,
  onClose,
  onCreateAnother,
}: UserCreatedModalProps) => {
  const handleCopyEmail = () => {
    if (user?.email) {
      navigator.clipboard.writeText(user.email);
      showMessageSuccess("Email copied to clipboard");
    }
  };

  const handleCopyUsername = () => {
    if (user?.username) {
      navigator.clipboard.writeText(user.username);
      showMessageSuccess("Username copied to clipboard");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="User Created Successfully"
      titleClassName="text-2xl font-bold text-center pb-4 text-green-600"
      maskCloseable={false}
    >
      <div className="space-y-4">
        {user && (
          <>
            <div className="space-y-3 rounded-lg bg-gray-50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">Full Name:</span>
                <span className="text-gray-900">
                  {user.profile?.familyName}
                  {' '}
                  {user.profile?.middleName}
                  {' '}
                  {user.profile?.lastName}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">Email:</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-900">{user.email}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-sm font-medium text-amberGold hover:text-amberGold/80"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">Username:</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-900">{user.username}</span>
                  <button
                    type="button"
                    onClick={handleCopyUsername}
                    className="text-sm font-medium text-amberGold hover:text-amberGold/80"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">Role:</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-gray-900">
                  {user.role}
                </span>
              </div>

              {user.profile?.phoneNumber && (
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Phone:</span>
                  <span className="text-gray-900">{user.profile.phoneNumber}</span>
                </div>
              )}

              {user.profile?.school && (
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">School:</span>
                  <span className="text-gray-900">{user.profile.school}</span>
                </div>
              )}

              {user.profile?.grade && (
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Grade:</span>
                  <span className="text-gray-900">{user.profile.grade}</span>
                </div>
              )}
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
              <p className="mb-1 font-medium">Note:</p>
              <p>Share the username and a temporary password with the user. They should change their password on first login.</p>
            </div>
          </>
        )}

        <div className="flex justify-center gap-3 pt-4">
          <Button
            name="Create Another User"
            onClick={onCreateAnother}
            className="bg-amberGold hover:bg-amberGold/90"
          />
          <Button
            name="Close"
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400"
          />
        </div>
      </div>
    </Modal>
  );
};
