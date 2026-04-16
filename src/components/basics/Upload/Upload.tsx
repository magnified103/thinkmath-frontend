'use client';

import type { DragEvent, ReactElement } from 'react';
import { useState } from 'react';

import { twMerge } from 'tailwind-merge';

import { IconUpload } from '@/components/basics/Icon';

const UPLOAD_INPUT_ID = 'upload';

export type UploadProps = {
  multiple?: boolean;
  accept?: string;
  renderFiles?: ReactElement;
  className?: string;
  placeholder?: ReactElement;
  onChange: (files: File[]) => void;
};

export const Upload = ({
  multiple = false,
  accept,
  renderFiles,
  className = '',
  placeholder,
  onChange,
}: UploadProps) => {
  const [isInDropZone, setIsInDropZone] = useState(false);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setIsInDropZone(true);
  };

  // onDragLeave sets inDropZone to false
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setIsInDropZone(false);
  };

  // onDragOver sets inDropZone to true
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    e.dataTransfer.dropEffect = 'copy';
    setIsInDropZone(true);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const files: File[] = Array.from(e.dataTransfer.files);

    if (files && files.length > 0) {
      onChange(files);
      setIsInDropZone(false);
    }
  };

  const onClickArea = () => {
    const input = document.getElementById(UPLOAD_INPUT_ID);

    if (!input) {
      return;
    }
    input.click();
  };

  return (
    <>
      <div
        className={twMerge(
          `w-full h-full flex justify-center items-center cursor-pointer border-[2px] border-gray-200 border-dashed ${
            isInDropZone ? 'bg-neutral-100' : 'bg-transparent'
          }`,
          className,
        )}
        onDragEnter={e => handleDragEnter(e)}
        onDragOver={e => handleDragOver(e)}
        onDragLeave={e => handleDragLeave(e)}
        onDrop={e => handleDrop(e)}
        role="button"
        tabIndex={0}
        onClick={onClickArea}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClickArea();
          }
        }}
      >
        {placeholder || (
          <div className="flex flex-col items-center justify-center gap-3 py-10">
            <IconUpload />
            <span className="text-gray-400">
              Drop your Photos/Videos in this section to upload.
            </span>
          </div>
        )}
        <input
          accept={accept}
          id={UPLOAD_INPUT_ID}
          type="file"
          multiple={multiple}
          className="hidden"
          onChange={(event) => {
            const fileList = event?.target?.files;
            if (!fileList) {
              return;
            }

            const files: File[] = Array.from(fileList);
            onChange(files);
            // Clear input value make sure onChange will be triggered in the next time
            event.target.value = '';
          }}
        />
      </div>
      {renderFiles}
    </>
  );
};
