import type { NotificationDto } from '@/types/notification';
import Image from 'next/image';
import React from 'react';
import border from '@/assets/icons/border.svg';
import teacher from '@/assets/images/teacher.jpeg';
import { formatDate } from '@/utils';

type Props = {
  data: NotificationDto | null;
  onClose: () => void;
};

const NoticeDialog = ({ data, onClose }: Props) => {
  if (!data) {
    return null;
  }
  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-2xl" style={{ maxHeight: '90vh' }}>
        {/* Container with relative positioning for overlay */}
        <div className="relative">
          <Image
            src={border}
            alt="Dialog frame"
            width={800}
            height={600}
            className="h-auto w-full"
          />
        </div>

        {/* Content overlay - positioned absolute over the frame */}
        <div className="absolute inset-0 flex flex-col gap-8 px-20 py-10 pb-16">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute -right-3 -top-3 flex size-12 items-center justify-center rounded-full bg-blazeOrange text-3xl font-semibold text-white shadow-lg"
          >
            X
          </button>

          {/* Teacher info */}
          <div className="mt-8 flex items-center gap-4">
            <div className="size-[80px] overflow-hidden rounded-full">
              <Image
                src={data.classroom.owner.profile?.avatar || teacher}
                alt={data.classroom.owner.profile?.lastName}
                width={80}
                height={80}
                className="size-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold">
                {`Teacher: ${data.classroom.owner.profile?.lastName}`}
              </h2>
              <p className="text-gray-600">{formatDate(data.createdAtUTC)}</p>
            </div>
          </div>

          {/* Message content */}
          <div className="max-h-64 space-y-4 overflow-y-auto">
            <p className="break-words text-lg">{data.message}</p>
          </div>

          <div className="mt-auto flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-royalBlue px-5 py-2 font-semibold text-white hover:bg-blue-600"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { NoticeDialog };
