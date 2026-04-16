"use client";

import type { NotificationCreate } from "@/types";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { createNotification } from "@/actions/server/notifications";
import {
  BackButton,
  Input,
  ModalUploadImmediately,
  Textarea,
} from "@/components";
import { Container } from "@/components/basics/Container";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [uploadFile, setUploadFile] = useState<"IMAGE" | null>(null);
  const [notification, setNotification] = useState<NotificationCreate>({
    title: "",
    message: "",
  });

  const onSubmit = async () => {
    try {
      notification.classId = id;
      await createNotification(notification);
      router.push(`/teacher/classes/${id}#notifications`);
      toast.success("Successfully created");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex h-auto w-full justify-center">
      <div className="mt-8 h-auto w-3/4 p-4">
        <div className="mb-4">
          <BackButton />
        </div>

        <Container title="Create Notification">
          <h2 className="pb-1 text-lg font-medium">Notification title</h2>
          <Input
            placeholder="Enter title"
            value={notification.title}
            onChange={e =>
              setNotification(prev => ({ ...prev, title: e.target.value }))}
          />
          <h2 className="mt-3 pb-1 text-lg font-medium">
            Notification message
          </h2>
          <Textarea
            placeholder="Enter message"
            onChange={e =>
              setNotification(prev => ({ ...prev, message: e.target.value }))}
          />

          <div className="mt-4 flex items-center gap-6">
            <button
              type="button"
              className="rounded-xl bg-amberGold px-6 py-2 font-bold text-black hover:bg-freshGreen"
              onClick={() => {
                setUploadFile("IMAGE");
              }}
            >
              Upload image
            </button>
            <button
              type="button"
              className="rounded-xl bg-amberGold px-6 py-2 font-bold text-white hover:bg-freshGreen"
              onClick={onSubmit}
            >
              Add notification
            </button>
          </div>
          {uploadFile && ["IMAGE"].includes(uploadFile || "") && (
            <ModalUploadImmediately
              type={uploadFile === "IMAGE" ? ".pdf" : ".mp4, .mov, .avi"}
              folderName="lecture-metadata"
              isOpen={uploadFile !== null}
              onClose={() => {
                setUploadFile(null);
              }}
              setResult={(value) => {
                if (value) {
                  // setLecture(prev => ({
                  //   ...prev,
                  //   metadata: [
                  //     ...(prev.metadata || []),
                  //     {
                  //       dataLink: (value as any).url,
                  //       type: uploadFile,
                  //     },
                  //   ],
                  // }));
                  setUploadFile(null);
                }
              }}
            />
          )}
        </Container>
      </div>
    </div>
  );
}
