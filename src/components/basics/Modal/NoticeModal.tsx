'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';

type NoticeModalProps = {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  title?: string;
};

export function NoticeModal({
  isOpen,
  onClose,
  title,
  children,
}: NoticeModalProps) {
  const [open, setOpen] = useState<boolean>(isOpen);

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50">
      <div className="relative flex aspect-[4/3] w-full max-w-3xl flex-col overflow-hidden rounded-2xl px-28 py-16">
        <div className="absolute inset-0 -z-10 ">
          <Image
            src="/images/notice-modal.svg"
            alt="Notice Modal"
            fill
            sizes="100vw"
            style={{
              objectFit: 'contain',
            }}
          />
        </div>

        <button
          type="button"
          className="absolute right-8 top-0 flex size-12 items-center justify-center rounded-full bg-blazeOrange text-white hover:bg-red-600"
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
        >
          <IoClose size={30} />
        </button>

        <div className="flex max-h-full flex-col gap-5 overflow-y-auto">
          <h1 className="text-2xl font-bold text-black">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
