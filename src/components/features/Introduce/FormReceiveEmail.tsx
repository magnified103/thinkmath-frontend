'use client';

import Image from 'next/image';
import { useState } from 'react';

import bgSendEmail from '@/assets/images/introduce/bg-send-email.png';
import { InputSingle } from '@/components/basics';

function FormReceiveEmail() {
  const [email, setEmail] = useState<string>('');
  return (
    <div className="relative mt-36 aspect-[2.55] w-full rounded-[20px]">
      <Image
        src={bgSendEmail}
        alt="Background"
        fill
        priority
        className="z-0 rounded-[inherit] object-cover"
      />
      <div className="absolute inset-0 z-10 rounded-[inherit] bg-blue-900/75"></div>
      <div className="absolute z-20 flex h-full w-[39.2%] items-center justify-center rounded-[50px] text-center text-white">
        <div className="flex flex-col gap-4 text-left">
          <h2 className="text-[46px] font-bold">Đăng ký nhận Email</h2>
          <p className="mb-2 text-xl font-medium">
            Nhận thông tin khoá học, thông tin ưu đãi...
          </p>
          <InputSingle
            value={email}
            onChangeValue={setEmail}
            className=""
            placeholder="Nhập email của bạn"
          />
        </div>
      </div>
    </div>
  );
}

export { FormReceiveEmail };
