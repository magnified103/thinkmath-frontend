"use client";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { getHistory } from "@/actions/server/problem/getHistory";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { HistoryCard } from "@/components/users/Card/HistoryCard";
import { DashboardSelection } from "@/components/users/Selection";
import { useHeaderHeight } from "@/hooks";

export const dynamic = "force-static";

function History() {
  const height = useHeaderHeight();
  const params = useSearchParams();
  const assignmentId = params.get("assignmentId");
  const problemSetId = params.get("problemSetId");
  const [timeRange, setTimeRange] = useState("TODAY");
  const [data, setData] = useState<any[]>([]);

  const handlerGetHistory = useCallback(async (range: string) => {
    if (!assignmentId || !problemSetId) {
      return;
    }

    try {
      const res = await getHistory({
        assignmentId,
        problemSetId,
        timeRange: range as
        | "YESTERDAY"
        | "TODAY"
        | "LAST_7_DAYS"
        | "MONTH"
        | "ALL_TIME",
      });
      setData((res.data as any)?.content || []);
    } catch (error) {
      console.error("Failed to fetch history:", error);
    }
  }, [assignmentId, problemSetId]);

  useEffect(() => {
    handlerGetHistory(timeRange);
  }, [timeRange, handlerGetHistory]);

  if (!assignmentId || !problemSetId) {
    return <div>No Data</div>;
  }

  return (
    <div
      className="flex flex-col items-center before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:opacity-5"
      style={{ paddingTop: `${height}px` }}
    >
      <TitleBar title="History" />
      <div className="flex w-4/5 pt-20">
        <DashboardSelection
          size="sm"
          options={[
            { label: "TODAY", value: "TODAY" },
            { label: "YESTERDAY", value: "YESTERDAY" },
            { label: "LAST 7 DAYS", value: "LAST_7_DAYS" },
            { label: "MONTH", value: "MONTH" },
            { label: "ALL TIME", value: "ALL_TIME" },
          ]}
          placeholder={timeRange}
          onChange={(e) => {
            const newTimeRange = (e as any).value;
            setTimeRange(newTimeRange);
          }}
        />
        <div className="w-full px-20">
          <div className="flex w-full justify-between">
            <h1 className="w-full text-center text-[33px] font-bold text-royalBlue">
              History
            </h1>
            <div className="flex w-[270px]">
              <div className="flex w-1/2 flex-col items-center justify-center rounded-l-[30px] p-1">
                <span>
                  <b>Skill</b>
                </span>
                <span>
                  <b>80%</b>
                </span>
              </div>
              <div className="flex w-1/2 flex-col items-center rounded-r-[30px] bg-royalBlue p-1 text-white">
                <span>
                  <b>Score</b>
                </span>
                <div className="flex items-center">
                  <FaStar size={17} />
                  <FaStar size={17} />
                  <FaStar size={17} />
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-10 pb-36 pt-10">
            {data.map(item => (
              <HistoryCard
                key={item.id}
                id={item.id}
                title={item.problemSet.name}
                score={item.score}
                totalScore={item.assignment.maxScore}
                startTime={item.createdAtUTC}
                endTime={item.submittedAt}
                imageUrl={item.problemSet.image}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
