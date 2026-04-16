import { format } from "date-fns";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import Complete from "@/assets/icons/features/complete.svg";
import Time from "@/assets/icons/features/time.svg";
import { DATE_FORMAT } from "@/constants";
import { Cover } from "../Cover/Cover";

type LessonCardProps = {
  status: "seen" | "unseen" | "complete";
  title: string;
  rightButtonTitle?: string;
  leftButtonTitle?: string;
  onClick?: () => void;
  onLeftButtonClick?: () => void;
  onRightButtonClick?: () => void;
  count: number;
  time: string;
  type: "lesson" | "practice";
};

export function LessonCard({
  status,
  title,
  count,
  rightButtonTitle,
  onClick,
  onLeftButtonClick,
  onRightButtonClick,
  time,
  leftButtonTitle,
  type,
}: LessonCardProps) {
  const background =
    status === "complete"
      ? "#74BE2D"
      : status === "seen"
        ? "#427DE1"
        : "#FFB800";

  const statusTitle =
    status === "complete" ? "Seen" : status === "seen" ? "Seen" : "Unseen";
  return (
    <div className="flex min-w-44 flex-col items-center justify-between gap-2 text-center">
      <button
        type="button"
        className="relative w-full min-w-44 duration-300 hover:scale-110"
        onClick={onClick}
      >
        <Cover
          className="aspect-[1.72] w-full bg-cover"
          imageUrl="/images/cover.png"
          type={
            status === "complete"
              ? "done"
              : status === "seen"
                ? "unlocked"
                : "complete"
          }
        />
        <div
          className="absolute right-0 top-0 flex items-center gap-2 rounded-bl-2xl rounded-tr-2xl px-5 py-1"
          style={{
            background,
          }}
        >
          <span className="text-[6px] font-bold">
            {type === "lesson"
              ? (
                  status === "complete" && (
                    <Image src={Complete} width={20} height={20} alt="" />
                  )
                )
              : (
                  <div className="flex items-center gap-1 font-bold">
                    <Image src={Time} width={10} height={10} alt="" />
                    <span>{format(new Date(time), DATE_FORMAT.HMDMY)}</span>
                  </div>
                )}
          </span>
        </div>
      </button>
      <h2 className="text-[12px] font-bold">{title}</h2>
      {/* <div className="flex items-center justify-center gap-2 rounded-full border border-[#D9D9D9] text-sm">
        <div className="flex gap-2 px-2 py-1">
          <div className="flex items-center gap-1">
            <Image src={Star} width={20} height={20} alt="" />
            <span className="text-[11px] text-[#8B8B8B]">
              <b className="text-black">98</b>
              {' '}
              / 100
            </span>
          </div>
          <div className="h-[20px] w-px bg-[#0000004D]"></div>
          <div className="flex items-center gap-1 text-[11px]">
            {count > 0 && (
              <>
                {Array.from({ length: 4 - count }, (_, i) => (
                  <Image key={i} src={Counted} width={15} height={15} alt="" />
                ))}
                {Array.from({ length: 4 - (4 - count) }, (_, i) => (
                  <Image key={i} src={Uncount} width={15} height={15} alt="" />
                ))}
              </>
            )}
          </div>
        </div>
      </div> */}
      <div
        className={twMerge(
          "flex gap-4 text-[9px] font-bold text-white",
          !leftButtonTitle || !rightButtonTitle ? "justify-center" : ""
        )}
      >
        {leftButtonTitle && (
          <button
            type="button"
            className="rounded-full bg-royalBlue p-1 px-4 hover:bg-blazeOrange"
            onClick={onLeftButtonClick}
          >
            {leftButtonTitle}
          </button>
        )}

        {rightButtonTitle && (
          <button
            type="button"
            className="rounded-full bg-amberGold p-1 px-4 hover:bg-blazeOrange"
            onClick={onRightButtonClick}
          >
            {rightButtonTitle}
          </button>
        )}
      </div>
    </div>
  );
}
