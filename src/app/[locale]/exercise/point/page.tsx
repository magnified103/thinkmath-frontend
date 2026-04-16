"use client";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { Nerko_One } from "next/font/google";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  getDoneQuestions,
  getQuestionResults,
  getSubmissionDetail,
} from "@/actions/server/attempt-problem-set-submit";
import { getQuestionsByProblemSet } from "@/actions/server/problem/getQuestion";
import { Footer } from "@/components";
import { APP_ROUTERS } from "@/constants";
import { useProfileDetailStore } from "@/stores";

const nerkoOne = Nerko_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-nerko-one",
});

type SubmissionDetail = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  score: number;
  submittedAt: string;
  completed: boolean;
  user: {
    username: string;
    profile: {
      familyName: string;
      middleName: string;
      lastName: string;
      avatar: string;
    };
  };
  assignment: {
    name: string;
  };
};

export default function PointPage() {
  const searchParams = useSearchParams();
  const { user } = useProfileDetailStore();
  const score = searchParams.get("score");
  const contestId = searchParams.get("contestId");
  const submissionId = searchParams.get("submissionId") ?? "";
  const revised = searchParams.get("revised") === "true";
  const classId =
    searchParams.get("classId") !== "" ? searchParams.get("classId") : null;
  const router = useRouter();
  const [answeredQuestion, setAnsweredQuestion] = useState<number>(0);
  const [totalQuestion, setTotalQuestion] = useState<number>(0);
  const [correctQuestion, setCorrectQuestion] = useState<number>(0);
  const [incorrectQuestion, setIncorrectQuestion] = useState<number>(0);

  const [submissionDetail, setSubmissionDetail] =
    useState<SubmissionDetail | null>(null);

  // Additional params for the new UI (all optional, with sane fallbacks)
  const title =
    searchParams.get("title") ?? submissionDetail?.assignment?.name ?? "";
  const account =
    searchParams.get("account") ??
    submissionDetail?.user?.username ??
    user?.username ??
    "";
  const fullName =
    searchParams.get("fullName") ??
    (submissionDetail?.user?.profile
      ? `${submissionDetail.user.profile.familyName} ${submissionDetail.user.profile.middleName} ${submissionDetail.user.profile.lastName}`
      : user?.profile
        ? `${user.profile.familyName} ${user.profile.middleName} ${user.profile.lastName}`
        : "");
  const avatarUrl =
    searchParams.get("avatarUrl") ??
    submissionDetail?.user?.profile?.avatar ??
    user?.profile?.avatar ??
    "/images/student.png";
  const answered = Number(searchParams.get("answered") ?? "0");
  const correct = Number(
    searchParams.get("correct") ?? (score ? Math.round(Number(score)) : 0)
  );
  const notAnswered = Number(searchParams.get("notAnswered") ?? "0");
  const incorrect = useMemo(() => {
    const val = answered - correct - notAnswered;
    return Number.isFinite(val) ? Math.max(val, 0) : 0;
  }, [answered, correct, notAnswered]);

  // Calculate time from submission detail
  const start =
    searchParams.get("start") ?? submissionDetail?.createdAtUTC ?? null;
  const end = searchParams.get("end") ?? submissionDetail?.submittedAt ?? null;

  const totalMinutes = useMemo(() => {
    const totalMinutesParam = searchParams.get("totalMinutes");
    if (totalMinutesParam) {
      return Number(totalMinutesParam);
    }
    if (start && end) {
      const startTime = new Date(start).getTime();
      const endTime = new Date(end).getTime();
      const diffMs = endTime - startTime;
      return Math.round(diffMs / 1000 / 60); // Convert to minutes
    }
    return undefined;
  }, [start, end, searchParams]);

  const formatDateTime = (v: string | null) => {
    if (!v) {
      return "N/A";
    }
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) {
      return v; // show raw if not a valid date
    }
    const HH = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const MM = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${HH}:${mm} ${dd} - ${MM} - ${yyyy}`;
  };

  useEffect(() => {
    if (!contestId) {
      return;
    }

    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      router.replace(`/dashboard/contest/${contestId}`);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router, contestId]);

  useEffect(() => {
    if (submissionId) {
      getSubmissionDetail(submissionId).then((res) => {
        if (res.kind === "OK" && res.data) {
          setSubmissionDetail(res.data);
          getQuestionsByProblemSet(res.data.problemSet.id).then(
            (resQuestions) => {
              if (resQuestions.kind === "OK" && resQuestions.data) {
                setTotalQuestion((resQuestions.data as any).length);
              }
            }
          );
        }
      });

      getQuestionResults(submissionId).then((res) => {
        if (res.kind === "OK" && res.data) {
          setCorrectQuestion(res.data.rightQuestionsList.length ?? 0);
          setIncorrectQuestion(res.data.wrongQuestionsList.length ?? 0);
        }
      });
      getDoneQuestions(submissionId).then((res) => {
        if (res.kind === "OK" && res.data) {
          setAnsweredQuestion(res.data.doneQuestionsList.length ?? 0);
        }
      });
    }
  }, [submissionId]);

  function handleBack() {
    if (classId) {
      router.replace(`/dashboard/class/${classId}`);
    } else if (revised) {
      router.replace(`/dashboard/revised-contest/${contestId}`);
    } else {
      router.replace(`/dashboard/contest/${contestId}`);
    }
  }

  return (
    <>
      <div
        className={`min-h-screen w-full bg-[#FFFAF0] ${nerkoOne.variable} relative px-4 py-6`}
      >
        <button
          onClick={handleBack}
          type="button"
          className="mb-6 inline-flex items-center rounded-full border-2 border-black bg-transparent px-3 py-1.5 hover:bg-amberGold/35"
        >
          <ChevronLeftIcon className="mr-2 size-8" strokeWidth={2} />
          <span className="pr-1.5 text-2xl font-semibold">BACK</span>
        </button>

        <div className="relative mx-auto w-full max-w-6xl rounded-3xl border-2 border-amberGold/70 bg-white/90 shadow-xl">
          {/* Header */}
          <div className="relative rounded-t-3xl bg-amberGold px-6 py-4 text-center">
            <button
              type="button"
              className="absolute right-6 top-4 rounded-full bg-white px-3 py-1.5 duration-200 hover:scale-105"
              onClick={() => {
                router.push(
                  `${
                    APP_ROUTERS.HISTORY_QUESTION
                  }?submissionId=${submissionId}&problemSetId=${
                    (submissionDetail as any).problemSet.id
                  }&assignmentId=${(submissionDetail as any).assignment.id}`
                );
              }}
            >
              View Detail
            </button>
            <div className="text-xl font-extrabold tracking-wider text-black">
              RESULT
            </div>
            {title
              ? (
                  <div className="mt-1 truncate text-lg font-semibold uppercase text-black/80">
                    {title}
                  </div>
                )
              : null}
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
            {/* Left: Avatar + Info */}
            <div className="flex items-start gap-4 md:col-span-5">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full ring-4 ring-amberGold/70">
                <Image
                  src={avatarUrl}
                  alt="avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm md:text-base">
                <div className="text-gray-500">Account</div>
                <div className="font-semibold text-gray-800">
                  {account || "N/A"}
                </div>
                <div className="text-gray-500">Full name</div>
                <div className="font-semibold text-gray-800">
                  {fullName || "N/A"}
                </div>
                <div className="text-gray-500">Start time</div>
                <div className="font-semibold text-gray-800">
                  {formatDateTime(start)}
                </div>
                <div className="text-gray-500">Submit time</div>
                <div className="font-semibold text-gray-800">
                  {formatDateTime(end)}
                </div>
                <div className="text-gray-500">Total time</div>
                <div className="font-semibold text-gray-800">
                  {totalMinutes !== undefined
                    ? `${totalMinutes} (minutes)`
                    : "N/A"}
                </div>
              </div>
            </div>

            {/* Middle: Stats */}
            <div className="grid grid-cols-2 gap-4 md:col-span-5">
              <div className="flex flex-col justify-between rounded-xl bg-amberGold/30 p-4 text-center">
                <div className="text-gray-700">Answered question</div>
                <div className="text-2xl font-bold text-gray-900">
                  {answeredQuestion}
                  /
                  {totalQuestion}
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-amberGold/30 p-4 text-center">
                <div className="text-gray-700">Correct answers</div>
                <div className="text-2xl font-bold text-gray-900">
                  {correctQuestion}
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-amberGold/30 p-4 text-center">
                <div className="text-gray-700">Incorrect answers</div>
                <div className="text-2xl font-bold text-gray-900">
                  {incorrectQuestion}
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-amberGold/30 p-4 text-center">
                <div className="text-gray-700">Not answered</div>
                <div className="text-2xl font-bold text-gray-900">
                  {totalQuestion - answeredQuestion}
                </div>
              </div>
            </div>

            {/* Right: Score */}
            <div className="flex flex-col items-center justify-center gap-3 md:col-span-2">
              <div className="rounded-full border border-gray-300 px-3 py-1 text-sm text-gray-700">
                Score
              </div>
              <div className="relative flex size-32 items-center justify-center rounded-full border-[10px] border-red-500 bg-white shadow-inner">
                <div className="text-3xl font-bold text-gray-900">
                  {score ? Math.round(Number(score)) : 0}
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-red-600/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
