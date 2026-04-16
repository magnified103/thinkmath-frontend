"use client";
import type { AssignmentAndProblemSetsDto } from "@/types/assignment/dto";
import type { ContestDto } from "@/types/contest";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { getAssignmentByContest } from "@/actions/server/assignments";
import { getContestById } from "@/actions/server/contests";
import { ContestCountDown } from "@/components/basics/CountDown/ContestCountDown";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { NoticeModal } from "@/components/basics/Modal/NoticeModal";
import { Avatar } from "@/components/users/Avatar";
import { RoundCard } from "@/components/users/Card/RoundCard";
import { includeContest } from "@/constants";

type Props = {
  contestId: string;
};

function Rounds({ contestId }: Props) {
  const router = useRouter();
  const [splitNumber, setSplitNumber] = useState(5);
  const [contestInfo, setContestInfo] = useState<ContestDto | null>(null);
  const [assignments, setAssignments] = useState<
    AssignmentAndProblemSetsDto[] | null
  >(null);
  const [scroll, setScroll] = useState(false);
  const [showContestInfo, setShowContestInfo] = useState(false);

  const statusCalculate = useCallback((round: AssignmentAndProblemSetsDto, data: any) => {
    if (!round.isOpen) {
      if (data.numberOfAttempts > 0) {
        return "complete";
      }
      console.log("28");
      return "locked";
    } else {
      if (data.numberOfAttempts === data.submitLimit) {
        console.log("31");
        return "locked";
      }

      return "unlocked";
    }
  }, []);

  useEffect(() => {
    const fetchContestInfo = async () => {
      const res = await getContestById(contestId);
      setContestInfo(res.data);
    };

    const fetchAssignments = async () => {
      const res = await getAssignmentByContest(contestId);
      setAssignments(res.data ? res.data.content : []);
    };

    fetchAssignments();
    fetchContestInfo();
  }, [contestId]);

  useEffect(() => {
    console.log(assignments);
  }, [assignments]);

  useEffect(() => {
    if (window.innerWidth < 1300) {
      setSplitNumber(3);
    }

    const handleScroll = () => {
      if (window.scrollY > 114) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const assignmentElements = useMemo(() => {
    return (
      assignments &&
      assignments.map(round => (
        <Fragment key={round.assignment.id}>
          <h2 className="pb-[20px] pt-[50px] text-[40px] font-bold text-[#A1BFDA]">
            {round.assignment.name}
          </h2>
          <div className="flex flex-col items-center gap-8">
            {Array.from({
              length: Math.ceil(round.problemSets.length / splitNumber),
            }).map((_, rowIndex) => (
              // eslint-disable-next-line react/no-array-index-key -- synthetic layout rows have no stable identifier
              <div className="flex items-center gap-8" key={`${round.assignment.id}-row-${rowIndex}`}>
                {round.problemSets
                  .slice(rowIndex * splitNumber, (rowIndex + 1) * splitNumber)
                  .map((data) => {
                    console.log("data", data);
                    return (
                      <div
                        className="flex h-full flex-col items-center gap-2"
                        key={data.assignmentProblemSetDto.id}
                      >
                        <RoundCard
                          contestId={contestId}
                          problemSetId={data.assignmentProblemSetDto.id}
                          imageUrl={data.assignmentProblemSetDto.image}
                          assignmentId={round.assignment.id}
                          time={format(
                            new Date(round.assignment.openAt) || "",
                            "dd/MM"
                          )}
                          highestScore={
                            data.allowViewScore ? data.highestScore : 0
                          }
                          submitLimit={data.submitLimit}
                          submitCount={data.submitLimit - data.numberOfAttempts}
                          status={statusCalculate(round, data)}
                        />
                        {statusCalculate(round, data) === "locked" && (
                          <ContestCountDown
                            targetTime={round.assignment.openAt || ""}
                            onFinish={() => {
                              router.refresh();
                            }}
                          />
                        )}
                        {statusCalculate(round, data) !== "locked" &&
                          data.numberOfAttempts > 0 &&
                          data.allowViewDetail
                          ? (
                              <button
                                type="button"
                                className="rounded-full bg-royalBlue p-1 px-2 text-[10px] text-white duration-200 hover:scale-110"
                                onClick={() => {
                                  router.push(
                                    `/dashboard/history?problemSetId=${data.assignmentProblemSetDto.id}&assignmentId=${round.assignment.id}`
                                  );
                                }}
                              >
                                View history
                              </button>
                            )
                          : (
                              <div className="p-3"></div>
                            )}
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        </Fragment>
      ))
    );
  }, [assignments, contestId, router, splitNumber, statusCalculate]);

  if (!assignments || assignments.length === 0) {
    return (
      <div className="flex h-screen w-full items-center justify-center text-gray-600">
        <span className="text-3xl font-bold">
          {includeContest.includes(contestId)
            ? "Chưa có vòng thi"
            : "No assignments"}
        </span>
      </div>
    );
  }

  return (
    <>
      <TitleBar title={contestInfo?.name || ""} backHref="/dashboard/contest" />
      <div className="flex w-4/5">
        <div className="relative flex w-[95%] px-20">
          <div className="fixed right-0 top-[201px] z-50 h-[calc(100vh-114px)] w-[220px]">
            <div
              className="flex flex-col items-center justify-center gap-4 rounded-bl-2xl bg-white px-3 pb-10 pt-4 drop-shadow-xl"
              style={{
                borderTopLeftRadius: scroll ? "1rem" : "0",
                transition: "border-top-left-radius 0.3s",
              }}
            >
              <Avatar />
              {/* <div className="flex w-full items-center justify-center gap-2 border-b border-b-[#0000004D] p-1 px-4 text-xl text-[#8F8F8F]">
            <Image src={Cup} width={35} height={35} alt="Star" />
            <span>TOP 10</span>
          </div> */}
              {/* <div className="flex w-full items-center justify-center gap-2 border-b border-b-[#0000004D] p-1 px-4 text-xl text-[#8F8F8F]">
            <Image src={Star} width={35} height={35} alt="Star" />
            <span>49.466</span>
          </div>
          <div className="flex w-full items-center justify-center gap-2 border-b border-b-[#0000004D] p-1 px-4 text-xl text-[#8F8F8F]">
            <Image src={Thunder} width={30} height={30} alt="Star" />
            <span>49.466</span>
          </div> */}
              {/* <button */}
              {/*  type="button" */}
              {/*  className="w-full rounded-full bg-[#3F3C8B] p-1 px-4 text-lg font-bold text-white" */}
              {/*  onClick={() => */}
              {/*    router.push(`/dashboard/contest/${contestId}/rank`)} */}
              {/* > */}
              {/*  Leaderboard */}
              {/* </button> */}
              <button
                type="button"
                className="w-full rounded-full bg-[#3F3C8B] p-1 px-4 text-lg font-bold text-white"
                onClick={() => setShowContestInfo(!showContestInfo)}
              >
                Introduce
              </button>
              {/* <button
            type="button"
            className="w-full rounded-full bg-[#3F3C8B] p-1 px-4 text-lg font-bold text-white"
          >
            History
          </button> */}
            </div>
          </div>

          <div className="flex w-full justify-between gap-10">
            <div className="flex w-full flex-col items-center">
              {assignmentElements}
            </div>
          </div>
          <NoticeModal
            isOpen={showContestInfo}
            onClose={() => setShowContestInfo(false)}
            title="Contest Info"
          >
            <div className="flex flex-col gap-4">
              <div className="flex w-full items-center justify-between">
                <span className="text-xl font-bold">{contestInfo?.name}</span>
              </div>
              <div className="flex w-full items-center justify-between">
                <span>{contestInfo?.description}</span>
              </div>
            </div>
          </NoticeModal>
        </div>
      </div>
    </>
  );
}

export { Rounds };
