type CourseCardProps = {
  title: string;
  onClick?: () => void;
};

export function CourseCard({ title, onClick }: CourseCardProps) {
  return (
    <>
      <div className="flex w-full items-center justify-between rounded-[16px] border border-[#00000080] bg-white p-1 drop-shadow-4xl">
        <div className="flex w-[calc(100%-350px)] flex-col gap-2 px-5">
          <h2 className="text-xs font-bold">{`Grade ${title}`}</h2>
        </div>
        <div className="flex items-center justify-center">
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl bg-royalBlue p-2 px-8 text-xs font-bold text-white hover:bg-[#2e569c]"
            onClick={() => {
              onClick && onClick();
            }}
          >
            See more
          </button>
        </div>
      </div>
    </>
  );
}
