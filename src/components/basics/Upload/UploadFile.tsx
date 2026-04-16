'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import { svgDecorate } from '@/assets/icons/svgsDecorate';
import { Upload } from './Upload';

const UploadFile = () => {
  const [filePath, setFilePath] = useState<string>('');

  const handleOnChangeFile = async (files?: File[]) => {
    const file = files?.[0] || null;
    if (!file) {
      return;
    }
    setFilePath(file.name);
  };

  return (
    <Upload
      accept=".jpeg, .jpg, .png"
      className="h-full border-none"
      placeholder={(
        <div className="aspect-[1.2] h-full rounded-2xl shadow-2xl">
          <div className="flex h-full flex-col items-center justify-between p-2 text-[#D9D9D9]">
            <div className="relative h-1/4 w-full">
              <Image
                src={svgDecorate.UPLOAD}
                fill
                alt="upload"
                className="object-contain"
              />
            </div>
            <span className="w-full text-center text-xl font-bold">
              Drag&Drop files here
            </span>
            <span className="text-xl font-bold">or</span>
            {filePath && (
              <span className="font-semibold text-blue-500">{filePath}</span>
            )}
            <div className="rounded-2xl border border-blue-500 p-3 font-bold text-blue-500">
              Browse File
            </div>
          </div>
        </div>
      )}
      onChange={handleOnChangeFile}
    />
  );
};

export default UploadFile;
