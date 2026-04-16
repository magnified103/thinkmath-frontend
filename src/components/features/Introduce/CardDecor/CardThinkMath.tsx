import Image from 'next/legacy/image';
import { twMerge } from 'tailwind-merge';
import bgAvatar from '@/assets/images/introduce/avatar-decor.png';

type CardThinkMathProps = {
  className?: string;
};

function CardThinkMath({ className }: CardThinkMathProps) {
  return (
    <div className={twMerge('relative shadow-md w-[247px] h-[286px] rounded-[30px] p-5 bg-[#F8F8F8]', className)}>
      <Image
        src={bgAvatar}
        alt="Background"
        width={208}
        height={200}
        priority
        className="rounded-[inherit] object-cover"
      />
      <span className="text-xl font-extrabold text-[#005992]">ThinkMath</span>
      <div className="flex items-center gap-1">
        <Image
          src="/images/icons/heart.svg"
          alt="Background"
          width={12}
          height={10}
          className="object-cover"
        />
        <div className="h-[5px] w-[66px] rounded-[30px] bg-[#E3E3E3]" />

      </div>
    </div>
  );
}

export { CardThinkMath };
