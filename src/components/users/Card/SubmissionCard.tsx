import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from 'react-toastify';
import { twMerge } from "tailwind-merge";
import { getAttemptIPHistory } from "@/actions/server/assignment/getAttemptIPHistory";
import { forceCompleteAssignment } from "@/actions/server/teachers/force-complete";
import { resubmitAssignment } from "@/actions/server/teachers/resubmit";
import Complete from "@/assets/icons/features/complete.svg";
import Star from "@/assets/icons/features/star.svg";
import Time from "@/assets/icons/features/time.svg";
import { Modal } from "@/components/basics";
import { Table } from "@/components/basics/Table";
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS } from "@/constants";
import { DateUtil } from "@/utils";
import { Cover } from "../Cover/Cover";

type SubmissionCardProps = {
  imageUrl?: string;
  title: string;
  score: number;
  id: string;
  totalScore: number;
  startAt: string;
  status?: boolean;
  submittedAt: string;
  switchTabCount?: number;
};

export function SubmissionCard({
  imageUrl,
  title,
  score,
  id,
  totalScore,
  status = false,
  startAt,
  switchTabCount,
  submittedAt,
}: SubmissionCardProps) {
  const searchParam = useSearchParams();
  const problemSetId = searchParam?.get("problemSetId") ?? "";
  const assignmentId = searchParam?.get("assignmentId") ?? "";
  const [ipLogModal, setIpLogModal] = useState<boolean>(false);
  const [dataLog, setDataLog] = useState<any[]>([]);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showConfirmForceSubmit, setShowConfirmForceSubmit] = useState<boolean>(false);
  const [showConfirmResubmit, setShowConfirmResubmit] = useState<boolean>(false);

  const router = useRouter();

  const handleViewDetail = () => {
    router.push(
      `${APP_ROUTERS.HISTORY_QUESTION}?submissionId=${id}&problemSetId=${problemSetId}&assignmentId=${assignmentId}`
    );
    console.log(
      `${APP_ROUTERS.HISTORY_QUESTION}?submissionId=${id}&problemSetId=${problemSetId}`
    );
  };

  const handleForceComplete = async () => {
    try {
      const res = await forceCompleteAssignment(id);
      toast.success(res.message || "Force complete assignment successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to force complete assignment");
    } finally {
      setShowConfirmForceSubmit(false);
    }
  };

  const handleRescore = async () => {
    try {
      await resubmitAssignment(id);
      router.refresh();

      toast.success("Resubmit assignment successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to resubmit assignment");
    } finally {
      setShowConfirmResubmit(false);
    }
  };

  useEffect(() => {
    if (ipLogModal) {
      getAttemptIPHistory(id, currentPage).then((res) => {
        setDataLog((res.data as any).content);
        setTotalPage((res.data as any).totalPages);
      });
    }
  }, [ipLogModal, currentPage, id]);

  return (
    <>
      <div className="flex w-full items-center rounded-[16px] border border-[#00000080] bg-white drop-shadow-4xl">
        <Modal
          isOpen={ipLogModal}
          onClose={() => setIpLogModal(false)}
          title="IP log"
          dialogPanelClassName="md:w-full"
          containerClassName="w-3/5"
        >
          {dataLog && dataLog.length > 0
            ? (
                <Table
                  data={[
                    ...dataLog.map(item => ({
                      "IP address": item.ipAddress,
                      "Created at": DateUtil.formatTimeWithTimeZone(
                        item.createdAtUTC
                      ),
                      "Updated at": DateUtil.formatTimeWithTimeZone(
                        item.updatedAtUTC
                      ),
                    })),
                  ]}
                />
              )
            : (
                <div className="flex w-full items-center justify-center gap-2 py-5 text-sm font-semibold">
                  No data
                </div>
              )}
          <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPage} />
        </Modal>
        <div className="relative">
          <Cover
            imageUrl={imageUrl || "/images/cover.png"}
            width="230px"
            height="140px"
            className="h-full max-w-44"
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
          <div className="flex items-center gap-2">
            {status
              ? (
                  <span className="text-[12px] font-bold text-green-500">
                    Completed
                  </span>
                )
              : (
                  <span className="text-[12px] font-bold text-red-500">
                    Incompleted
                  </span>
                )}
            <div className="flex items-center gap-2 text-[8px]">
              <span>
                <b>
                  Switch tab:
                  {' '}
                  <b>{switchTabCount}</b>
                </b>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[8px]">
            <Image src={Time} width={10} height={10} alt="" />
            <span>
              Start at:
              {' '}
              <b>{DateUtil.formatTimeWithTimeZone(startAt)}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 text-[8px]">
            <Image src={Time} width={10} height={10} alt="" />
            <span>
              Submitted at:
              {" "}
              <b>{DateUtil.formatTimeWithTimeZone(submittedAt)}</b>
            </span>
          </div>
        </div>
        <div className="h-[80px] w-px bg-[#0000004D]"></div>
        <div className="flex w-1/5 flex-col items-center justify-center gap-2 px-5">
          {!status
            ? (
                <button
                  type="button"
                  onClick={() => setShowConfirmForceSubmit(true)}
                  className={twMerge("flex w-[130px] items-center justify-center gap-2 rounded-[30px] p-1 text-xs font-bold text-white duration-200 hover:scale-110 bg-red-500")}
                >
                  Force complete
                </button>
              )
            : (
                <button
                  type="button"
                  onClick={() => setShowConfirmResubmit(true)}
                  className={twMerge("flex w-[130px] items-center justify-center gap-2 rounded-[30px] p-1 text-xs font-bold text-white duration-200 hover:scale-110 bg-royalBlue")}
                >
                  Resubmit
                </button>
              )}

          <button
            type="button"
            onClick={handleViewDetail}
            className="flex w-[130px] items-center justify-center gap-2 rounded-[30px] bg-royalBlue p-1 text-xs font-bold text-white duration-200 hover:scale-110"
          >
            View detail
          </button>
          <button
            type="button"
            onClick={() => setIpLogModal(true)}
            className="flex w-[130px] items-center justify-center gap-2 rounded-[30px] bg-royalBlue p-1 text-xs font-bold text-white duration-200 hover:scale-110"
          >
            View IP log
          </button>
        </div>
        {showConfirmForceSubmit && (
          <Modal
            title="Warning"
            isOpen
            onClose={() => {
              setShowConfirmForceSubmit(false);
            }}
          >
            <p>Are you sure you want to force complete this assignment?</p>
            <div className="flex w-full items-center justify-end gap-2">
              <button
                type="button"
                className="rounded-lg bg-amberGold px-5 py-1"
                onClick={() => {
                  setShowConfirmForceSubmit(false);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-lg bg-amberGold px-5 py-1"
                onClick={() => {
                  handleForceComplete().then();
                }}
              >
                Confirm
              </button>
            </div>
          </Modal>
        )}
        {showConfirmResubmit && (
          <Modal
            title="Warning"
            isOpen
            onClose={() => {
              setShowConfirmResubmit(false);
            }}
          >
            <p>Are you sure you want to resubmit this assignment?</p>
            <div className="flex w-full items-center justify-end gap-2">
              <button
                type="button"
                className="rounded-lg bg-amberGold px-5 py-1"
                onClick={() => {
                  setShowConfirmResubmit(false);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-lg bg-amberGold px-5 py-1"
                onClick={() => {
                  handleRescore().then();
                }}
              >
                Confirm
              </button>
            </div>
          </Modal>
        )}
      </div>
    </>
  );
}
