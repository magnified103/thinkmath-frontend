"use client";
import type { ClassDto } from "@/types/classes";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { Avatar } from "flowbite-react";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { deleteClassById, getClassById } from "@/actions/server/classes";
import { BackButton, Modal } from "@/components";
import {
  ListAssignment,
  ListLecture,
  ListNotification,
  ParticipantsTable,
} from "@/components/features/class";
import { showError, showMessageSuccess } from "@/utils";

function Page() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [deleteClassId, setDeleteClassId] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const [classRes, setClass] = useState<ClassDto | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Define tab configuration
  const tabs = useMemo(() => [
    { name: "Lectures", hash: "#lectures" },
    { name: "Assignments", hash: "#assignments" },
    { name: "Participants", hash: "#participants" },
    { name: "Notifications", hash: "#notifications" },
  ], []);

  // Get initial tab index from URL hash
  const getTabIndexFromHash = useCallback(() => {
    if (typeof window === "undefined") {
      return 0;
    }
    const hash = window.location.hash;
    const index = tabs.findIndex(tab => tab.hash === hash);
    return index >= 0 ? index : 0;
  }, [tabs]);

  // Handle tab change
  const handleTabChange = (index: number) => {
    setSelectedIndex(index);
    const newHash = tabs[index].hash;
    // Update URL hash without triggering a page reload
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${newHash}`
    );
  };

  useEffect(() => {
    getClassById(id).then((res) => {
      setClass(res.data);
      setLoading(false);
    });
  }, [id]);

  // Set initial tab based on URL hash
  useEffect(() => {
    setSelectedIndex(getTabIndexFromHash());
  }, [getTabIndexFromHash]);

  // Listen for hash changes (e.g., browser back/forward)
  useEffect(() => {
    const handleHashChange = () => {
      setSelectedIndex(getTabIndexFromHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [getTabIndexFromHash]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-11/12 items-center p-8">
        <BackButton />
        <div className="flex flex-1 justify-center">
          <h1 className="text-4xl font-bold text-royalBlue">
            {classRes?.name}
          </h1>
        </div>
        <div className="flex items-center">
          <Avatar img="/images/teacher.png" size="md" />
        </div>
      </div>

      <div className="flex w-11/12 flex-col gap-3 p-5">
        <TabGroup
          selectedIndex={selectedIndex}
          onChange={handleTabChange}
          className="w-full"
        >
          <TabList className="flex gap-10 border-b-[0.5px] border-black/50">
            {tabs.map((tab, index) => (
              <Tab
                key={tab.name}
                className={({ selected }) =>
                  `pr-3 py-4 leading-[100%] text-2xl font-semibold ${
                    selected
                      ? "border-b-4 border-freshGreen focus-visible:outline-none"
                      : ""
                  }`}
              >
                {tab.name}
              </Tab>
            ))}
            <div className="flex flex-1 justify-end gap-2 py-3">
              <button
                type="button"
                className="rounded-lg bg-amberGold px-4 py-2 text-white hover:bg-limeGreen"
                onClick={() => {
                  router.push(`/teacher/classes/${id}/edit`);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="rounded-lg bg-amberGold px-4 py-2 text-white hover:bg-limeGreen"
                onClick={() => {
                  setDeleteClassId(id);
                }}
              >
                Delete
              </button>
            </div>
          </TabList>

          <TabPanels>
            <TabPanel className="flex flex-col items-center gap-12 py-10">
              <ListLecture classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ListAssignment classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ParticipantsTable classId={id} />
            </TabPanel>
            <TabPanel className="flex flex-col items-center gap-12 py-12">
              <ListNotification classId={id} />
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </div>
      <Modal
        isOpen={deleteClassId !== null}
        onClose={() => setDeleteClassId(null)}
        parentClassName="max-h-[300px]"
        dialogPanelClassName="md:w-full"
        containerClassName="w-10/12 xl:w-4/12"
        title="Confirm Delete Class"
      >
        <div className="flex flex-col gap-4">
          <span>Are you sure you want to delete this class?</span>
          <div className="flex gap-2">
            <button
              type="button"
              className="w-full rounded-lg bg-amberGold px-4 py-2 text-white hover:bg-limeGreen"
              onClick={async () => {
                if (deleteClassId) {
                  deleteClassById(deleteClassId)
                    .then(() => {
                      setDeleteClassId(null);
                      router.push("/teacher/classes");
                      showMessageSuccess("Successfully");
                    })
                    .catch((error) => {
                      showError("Failed to delete class");
                      console.error("Failed to delete class:", error);
                    });
                }
              }}
            >
              Confirm
            </button>
            <button
              type="button"
              className="w-full rounded-lg bg-gray-300 px-4 py-2 hover:bg-gray-400"
              onClick={() => setDeleteClassId(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Page;
