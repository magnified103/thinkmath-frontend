"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Card } from "@/components/users/Card";
import { useWindowWidth } from "@/hooks";
import { useProfileDetailStore } from "@/stores";
import { ModalStartDailyChallenge } from "./ModalStartDailyChallenge";

const Contests = () => {
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const [isOpenModalDaily, setIsOpenModalInfo] = useState<boolean>(false);
  const width = useWindowWidth();

  // const handlePushingSpecificContestPage = (username: string) => {
  //   if (!username) {
  //     return;
  //   }
  //   console.log("username", username);

  //   const lowercaseUsername = username.toLowerCase();

  //   if (lowercaseUsername.startsWith("KVMB-M1".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/b90a187d-b43e-4847-b408-7972ec6ff35b"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMT-M1".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/28263d5f-7e4e-48b4-9545-149fa875183b"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMB-M2".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/6ea5cee8-8fef-4940-8926-fb3bc049b21a"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMT-M2".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/3d0bd914-8a3a-4b15-a430-0e545c584651"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMN_M1".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/33a8c1a4-7fdb-44b0-b767-588bd10a5962"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMN-M1".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/33a8c1a4-7fdb-44b0-b767-588bd10a5962"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMN_M2".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/f12ded42-9021-41f2-a2a6-abc93b93832e"
  //     );
  //   } else if (lowercaseUsername.startsWith("KVMN-M2".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/f12ded42-9021-41f2-a2a6-abc93b93832e"
  //     );
  //   } else if (lowercaseUsername.startsWith("CKTQ-M1".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/447da34c-f755-4261-b0c8-326035859384"
  //     );
  //   } else if (lowercaseUsername.startsWith("CKTQ-M2".toLowerCase())) {
  //     router.push(
  //       "/dashboard/contest-info/83100383-3645-45f5-b8c9-dd26972cf2f8"
  //     );
  //   } else {
  //     router.push(
  //       "/dashboard/contest-info/53702e94-a1f3-46aa-972c-17b41da1685e"
  //     );
  //   }
  // };
  const handleCloseModal = () => {
    setIsOpenModalInfo(false);
  };

  return (
    <>
      <Sidebar />
      <div className="flex h-[97vh] w-full flex-col items-center justify-center p-4 py-[50px]">
        <div
          className="grid size-8/12 grid-flow-col grid-rows-2"
          style={{
            width: width < 1400 ? (width < 1040 ? "100%" : "80%") : "60%",
            gap: width < 1040 ? "20px" : "40px",
          }}
        >
          {/* <div
            className="row-span-2 flex max-w-[618px] justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              handlePushingSpecificContestPage(user?.username ?? "");
            }}
            onKeyUp={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handlePushingSpecificContestPage(user?.username ?? "");
              }
            }}
          >
            <Card title="Tin học trẻ mở rộng" cover="/images/tinhoctre.png" />
          </div> */}
          <div
            className="row-span-2 flex max-w-[618px]  justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              router.push("/dashboard/public-contests");
            }}
            onKeyUp={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                router.push("/dashboard/public-contests");
              }
            }}
          >
            <Card title="Public Contest" cover="/images/public-contest.png" />
          </div>
          <div
            className="row-span-2 flex max-w-[618px] justify-center"
            role="button"
            tabIndex={0}
            onClick={() => {
              router.push("/dashboard/contest");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                router.push("/dashboard/contest");
              }
            }}
          >
            <Card title="My Contest" cover="/images/my-contest.png" />
          </div>
        </div>
        <ModalStartDailyChallenge
          isOpen={isOpenModalDaily}
          closeModal={handleCloseModal}
        />
      </div>
    </>
  );
};

export { Contests };
