import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import Complete from '@/assets/icons/features/complete.svg';
import Star from '@/assets/icons/features/star.svg';
import Time from '@/assets/icons/features/time.svg';
import { APP_ROUTERS } from '@/constants';
import { DateUtil } from '@/utils';
import { Cover } from '../Cover/Cover';

type HistoryCardProps = {
  imageUrl?: string;
  title: string;
  score: number;
  id: string;
  totalScore: number;
  startTime: string;
  endTime: string;
};

export function HistoryCard({
  imageUrl,
  title,
  score,
  id,
  totalScore,
  startTime,
  endTime,
}: HistoryCardProps) {
  const searchParam = useSearchParams();
  const problemSetId = searchParam?.get('problemSetId') ?? '';
  const assignmentId = searchParam?.get('assignmentId') ?? '';
  const router = useRouter();

  const handleViewDetail = () => {
    router.push(
      `${APP_ROUTERS.HISTORY_QUESTION}?submissionId=${id}&problemSetId=${problemSetId}&assignmentId=${assignmentId}`,
    );
    console.log(
      `${APP_ROUTERS.HISTORY_QUESTION}?submissionId=${id}&problemSetId=${problemSetId}`,
    );
  };

  return (
    <>
      <div className="flex w-full items-center rounded-[16px] border border-[#00000080] bg-white drop-shadow-4xl">
        <div className="relative">
          <Cover
            imageUrl={imageUrl || '/images/cover.png'}
            width="143px"
            height="106px"
            type="complete"
          />
          <div className="absolute right-0 top-0 rounded-bl-[16px] rounded-tr-[16px] bg-amberGold p-1 px-4 text-center text-[46px] font-semibold">
            <Image src={Complete} width={20} height={20} alt="" />
          </div>
        </div>
        <div className="flex w-[calc(100%-350px)] flex-col gap-2 px-5 py-2">
          <h2 className="text-xs font-bold">{title}</h2>
          <div className="flex gap-10">
            <div className="flex items-center gap-2 text-sm">
              <Image src={Star} width={13} height={13} alt="" />
              <span>
                <b>{score}</b>
                {' '}
                /
                {totalScore}
              </span>
            </div>
            {/* <div className="flex items-center gap-2 text-[10px]">
              <Image src={Heart} width={13} height={13} alt="" />
              <span>
                <b>2</b>
                {' '}
                / 3
              </span>
            </div> */}
          </div>
          <div className="flex items-center gap-2 text-[8px]">
            <Image src={Time} width={10} height={10} alt="" />
            <span>
              Start at:
              {' '}
              <b>{DateUtil.formatTimeWithTimeZone(startTime)}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 text-[8px]">
            <Image src={Time} width={10} height={10} alt="" />
            <span>
              End at:
              {' '}
              <b>{DateUtil.formatTimeWithTimeZone(endTime)}</b>
            </span>
          </div>
        </div>
        <div className="h-[80px] w-px bg-[#0000004D]"></div>
        <div className="flex items-center justify-center px-5">
          <button
            type="button"
            onClick={handleViewDetail}
            className="flex items-center gap-2 rounded-[30px] bg-royalBlue p-2 px-8 text-xs font-bold text-white duration-200 hover:scale-110"
          >
            View detail
          </button>
        </div>
      </div>
    </>
  );
}
