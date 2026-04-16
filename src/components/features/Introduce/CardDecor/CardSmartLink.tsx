import Image from 'next/image';
import { twMerge } from 'tailwind-merge';

type CardSmartLinkProps = {
  className?: string;
};

function CardSmartLink({ className }: CardSmartLinkProps) {
  return (
    <div
      className={twMerge(
        'w-[251px] h-[188px] bg-white rounded-[30px] p-4 shadow-md',
        className,
      )}
    >
      <div className="flex size-full flex-col gap-2 rounded-[20px] bg-[#F0F0F0] px-4 py-5">
        <span className="text-[15px] font-extrabold">Smart Link</span>
        <div className="flex w-full items-center  justify-between">
          <div className="flex h-7 w-[82%] items-center justify-center gap-2 rounded-[5px] bg-white">
            <Image
              src="/images/icons/chain.svg"
              alt="icon"
              width={19}
              height={8}
              priority
            />
            <div className="h-[6px] w-[69%] rounded-[30px] bg-[#CCE9CC]"></div>
          </div>

          <div className="flex size-6 items-center justify-center rounded-full bg-white">
            <Image
              src="/images/icons/agree.svg"
              alt="icon"
              width={10}
              height={8}
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex w-full items-center  justify-between">
          <div className="flex h-7 w-[82%] items-center justify-center gap-2 rounded-[5px] bg-white">
            <Image
              src="/images/icons/chain.svg"
              alt="icon"
              width={19}
              height={8}
              priority
            />
            <div className="h-[6px] w-[69%] rounded-[30px] bg-[#CCE9CC]"></div>
          </div>

          <div className="flex size-6 items-center justify-center rounded-full bg-white">
            <Image
              src="/images/icons/agree.svg"
              alt="icon"
              width={10}
              height={8}
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export { CardSmartLink };
