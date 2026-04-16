import Image from 'next/image';
import { twMerge } from 'tailwind-merge';

type CardInfoProps = {
  className?: string;
};

function CardInfo({ className }: CardInfoProps) {
  return (
    <div
      className={twMerge(
        'p-4 bg-white rounded-[30px] shadow-md w-[251px] h-[317px]',
        className,
      )}
    >
      <div className="flex flex-col gap-5 rounded-[20px] border-[#DCDCDC] px-4 py-9">
        <div className="flex flex-col gap-2">
          <div className="flex gap-1">
            <Image
              src="/images/icons/star.svg"
              alt="icon"
              width={18}
              height={18}
              priority
              className="rounded-[inherit] object-cover"
            />
            <span className="text-[15px] font-extrabold text-titlefield">
              Post Method
            </span>
          </div>
          <span className="flex items-center gap-1">
            <input type="radio" id="autoPost" name="method" />
            <label htmlFor="autoPost">Auto Post</label>
          </span>
          <span className="flex items-center gap-1">
            <input type="radio" id="postRemainder" name="method" />
            <label htmlFor="postRemainder">Post Remainder</label>
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex h-10 items-center justify-between gap-2 rounded-[10px] border-[#72CCFF] bg-[#F2F2F2] px-3 hover:border hover:bg-[#E9F7FF]">
            <span className="text-[15px] font-semibold">Mar 24, 12:30 Am</span>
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

          <div className="flex h-10 items-center justify-between gap-2 rounded-[10px] border-[#72CCFF] bg-[#F2F2F2] px-3 hover:border hover:bg-[#E9F7FF]">
            <span className="text-[15px] font-semibold">Mar 24, 12:30 Am</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CardInfo };
