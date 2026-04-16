"use client";
import type { ModalProps } from "@/components";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { upload } from "@/actions/server/upload/upload";
import { Modal } from "@/components";
import { Button } from "@/components/basics";
import { Upload } from "@/components/basics/Upload/Upload";
import { showError } from "@/utils";
import { UploadPlaceholder } from "./UploadPlaceholder";

const UPLOAD_INPUT_ID = "upload";

type EditImageProps = {
  avatar?: string;
  folderName: "contest" | "avatar" | "problem-image";
  onUploadSuccess: (urlAvatar: string) => void;
} & Pick<ModalProps, "isOpen" | "onClose">;

const EditImage = ({
  isOpen,
  onClose,
  folderName = "contest",
  onUploadSuccess,
  avatar = "",
}: EditImageProps) => {
  const [loading, setLoading] = useState(false);
  const [fileUpload, setFileUpload] = useState<File | null>(null);
  const [filePath, setFilePath] = useState<string>(avatar);

  useEffect(() => {
    setFilePath(avatar);
  }, [avatar]);

  const onUploadFile = async () => {
    if (!fileUpload) {
      return;
    }
    setLoading(true);
    try {
      const res = await upload({
        folderName,
        file: fileUpload,
      });

      const url = res.data?.data ?? "";
      onUploadSuccess(url);
      onClose();
    } catch {
      showError("Sorry, something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleOnChangeFile = async (files?: File[]) => {
    const file = files?.[0] || null;
    if (!file) {
      return;
    }

    setFileUpload(file);
    setFilePath(window.URL.createObjectURL(file));
  };

  return (
    <div className="relative">
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Edit Photo"
        titleClassName="text-[26px] font-bold text-center pb-4"
        dialogPanelClassName="mx-auto"
        maskCloseable={false}
        loading={loading}
      >
        <div className="flex gap-4 max-sm:flex-col max-sm:items-center">
          <Upload
            accept=".jpeg, .jpg, .png"
            className="size-auto border-none"
            placeholder={
              <div className="size-full">
                <div className="relative size-40">
                  {!!filePath && (
                    <Image
                      className="rounded-md object-cover"
                      src={filePath}
                      alt="Avatar"
                      fill
                    />
                  )}

                  {((!fileUpload && !filePath) ||
                    typeof fileUpload === "string") && (
                    <div className="absolute right-0 top-0">
                      <UploadPlaceholder />
                    </div>
                  )}
                </div>
              </div>
            }
            onChange={handleOnChangeFile}
          />
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="font-medium">Add photo from your library</span>
              <label
                className="mt-4 w-fit cursor-pointer rounded-lg border-2 border-amberGold bg-transparent p-2.5 text-amberGold"
                htmlFor={UPLOAD_INPUT_ID}
              >
                Preview
              </label>
            </div>
            <Button
              className="m-auto w-40"
              onClick={() => onUploadFile()}
              name="Save"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { EditImage };
