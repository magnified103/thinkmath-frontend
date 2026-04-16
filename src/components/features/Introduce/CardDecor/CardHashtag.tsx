import { twMerge } from 'tailwind-merge';

type CardHashtagProps = {
  className?: string;
};

function CardHashtag({ className }: CardHashtagProps) {
  return (
    <div className={twMerge('w-[245px] h-[251px] rounded-[30px] bg-white p-4 shadow-md', className)}>
      <div
        className="flex flex-col gap-2 border-[#DCDCDC] px-3 py-5"
      >
        <div className="flex gap-2 pb-2 text-[25px] text-[#D71049]">
          <span className="font-black">#</span>
          <span className="">Hastag Finder</span>
        </div>

        <div className="flex w-full gap-1">
          <div className="flex-1 rounded-[57px] bg-[#CCE9CC] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#9EC39E]"></div>
          </div>
          <div className="flex-1 rounded-[57px] bg-[#FCEDC6] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#CFC29F]"></div>
          </div>
        </div>

        <div className="flex w-full gap-1">
          <div className="flex-1 rounded-[57px] bg-[#FCEDC6] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#CFC29F]"></div>
          </div>
          <div className="flex-[1.5] rounded-[57px] bg-[#FFD6F3] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#E2A5D0]"></div>
          </div>
          <div className="flex-[1.5] rounded-[57px] bg-[#CCE9CC] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#9EC39E]"></div>
          </div>
        </div>

        <div className="flex w-full gap-1">
          <div className="flex-1 rounded-[57px] bg-[#CCE9CC] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#9EC39E]"></div>
          </div>
          <div className="flex-1 rounded-[57px] bg-[#FFD6F3] px-4 py-3">
            <div className="h-2 w-full rounded-[30px] bg-[#E2A5D0]"></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export { CardHashtag };
