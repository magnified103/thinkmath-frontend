'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { twMerge } from 'tailwind-merge';
import { APP_ROUTERS } from '@/constants';

type FooterProps = {
  className?: string;
};

function Footer({ className }: FooterProps) {
  const pathname = usePathname();

  const isShowFooter = useMemo(() => {
    return ![APP_ROUTERS.AUTH].includes(pathname);
  }, [pathname]);

  return (
    isShowFooter && (
      <div
        className={twMerge(
          'h-[535px] flex flex-col justify-end relative z-[100] bg-white',
          className,
        )}
      >
        <div className="z-[999999] flex size-full justify-center">
          <div className="flex size-full max-w-[1420px] items-center border-t-2 border-solid border-[#D9D9D9] px-4 py-[100px]">
            <div className="flex size-full flex-col justify-between gap-9">
              <div className="flex w-full justify-between">
                <Link href="/">
                  <Image
                    src="/images/logo-black.svg"
                    width={260}
                    height={40}
                    alt=""
                  />
                </Link>
              </div>

              {/* Contact */}
              <div className="flex size-full justify-between">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex flex-col gap-5">
                    <span className="text-[18px] text-titlefield">
                      <b>Trụ sở chính</b>
                    </span>
                    <div className="flex flex-col text-[15px]">
                      <span>
                        <b>Địa chỉ:</b>
                        {' '}
                        23 Đường T5, Khu phố 3, P Tây Thạnh, Q
                        Tân Phú, HCM
                      </span>
                      <span>Giấy phép số 22/GP-TTĐT của Bộ TTTT</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5">
                    <span className="text-[18px] text-titlefield">
                      <b>Đường dây nóng</b>
                    </span>
                    <div className="flex flex-col text-[15px]">
                      <span className="flex gap-2">
                        <Image
                          src="/images/icons/phone.svg"
                          width={14}
                          height={10}
                          alt=""
                        />
                        <b>(84) 97 2358 9518</b>
                      </span>
                      <Link href="https://www.facebook.com/ThinkMath.vn" className="flex items-center gap-2">
                        <Image
                          src="/images/icons/FB.svg"
                          width={20}
                          height={20}
                          alt=""
                        />
                        ThinkMath.vn
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Concerned */}
                <div className="flex h-full flex-col gap-5">
                  <span className="text-[18px] text-titlefield">
                    <b>Có thể bạn quan tâm</b>
                  </span>
                  <div className="flex flex-col gap-2 text-[15px]">
                    <Link href="/">
                      <span className="cursor-pointer">Về ThinkMath</span>
                    </Link>
                    <Link href="/">
                      <span className="cursor-pointer">
                        Các khoá học sắp mở
                      </span>
                    </Link>
                    <Link href="/">
                      <span className="cursor-pointer">Câu hỏi thường gặp</span>
                    </Link>
                    <Link href="/">
                      <span className="cursor-pointer">Liên hệ</span>
                    </Link>
                  </div>
                </div>

                <div className="flex h-full flex-col gap-5">
                  <div className="flex items-center text-[18px]">
                    © 2025 develop by
                    <Image
                      src="/ALGOMASTER_WORD.png"
                      width={115}
                      height={40}
                      className="relative right-1 top-[0.5px]"
                      alt=""
                    />
                  </div>
                  <div className="relative size-full">
                    <Image
                      src="/images/ALGOMASTER-Logo.png"
                      fill
                      className="object-contain"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Copyright */}
        <div className="flex h-[60px] w-full justify-center bg-amberGold text-black">
          <div className="flex w-full max-w-[1320px] items-center px-4">
            <div className="flex items-center">
              <span>© 2025 develop by</span>
              <Image
                src="/ALGOMASTER_WORD.png"
                width={115}
                className="relative right-1 top-px"
                height={40}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    )
  );
}

export { Footer };
