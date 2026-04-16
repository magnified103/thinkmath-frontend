"use client";
import type { LectureDetail } from "@/types";
import type { LectureCategory } from "@/types/lecture-category";
import { Avatar } from "flowbite-react";
import { debounce } from "lodash-es";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { deleteLecture } from "@/actions/server/lecture/deleteLecture";
import { getLectureOwned } from "@/actions/server/lecture/getLecturesOwned";
import { searchLectureOwned } from "@/actions/server/lecture/searchLecturesOwned";
import { getOwnedLectureCategories } from "@/actions/server/teachers/getOwnedLectureCategories";
import { getOwnedLecturesByCategory } from "@/actions/server/teachers/getOwnedLecturesByCategory";
import { searchLectureCategories } from "@/actions/server/teachers/searchLectureCategories";
import Search from "@/assets/icons/features/search.svg";
import { Modal } from "@/components";
import { Sidebar } from "@/components/layout/sidebar";
import { Pagination } from "@/components/ui/pagination";
import { DashboardSelection } from "@/components/users/Selection";
import { useHeaderHeight } from "@/hooks";
import { showError } from "@/utils";
import { ManagerButton } from "../../../../../components/basics/Button/ManageButton";

const ALL_QUERY = {
  name: "all",
  description: "all",
};

function Lectures() {
  const router = useRouter();
  const height = useHeaderHeight();
  const [lectures, setLectures] = useState<LectureDetail[] | null>([]);
  const [searchCategory, setSearchCategory] = useState<string>("");
  const [categories, setCategories] = useState<LectureCategory[]>([ALL_QUERY]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLecture, setSelectedLecture] = useState<string | null>(null);
  const [selectedCatergory, setSelectedCategory] = useState<string>(
    categories.length > 0 ? categories[0].name : ""
  );

  const fetchCategories = useCallback(async (value: string) => {
    try {
      let res: Awaited<ReturnType<typeof searchLectureCategories>> | Awaited<ReturnType<typeof getOwnedLectureCategories>>;
      let categoriesData: LectureCategory[];
      if (value) {
        res = await searchLectureCategories(value);
        categoriesData = res.data.data;
      } else {
        res = await getOwnedLectureCategories();
        categoriesData = [ALL_QUERY, ...res.data.data];
      }

      setCategories(categoriesData);
    } catch {
      showError("Something went wrong");
    }
  }, []);

  const searchLecture = useCallback(async (query: string) => {
    if (query.trim() === "") {
      setSelectedCategory("all");
      getLectureOwned(currentPage).then((res) => {
        setLectures(res.data.content);
        setTotalPage(res.data.totalPages);
      });
      return;
    }

    searchLectureOwned(query)
      .then((res) => {
        setLectures(res.data.content);
        setCurrentPage(1);
        setTotalPage(res.data.totalPages);
      })
      .catch(() => {
        showError("Something went wrong");
      });
  }, [currentPage]);

  const searchDebounced = useMemo(
    () => debounce((query: string) => {
      searchLecture(query);
    }, 300),
    [searchLecture]
  );

  const fetchData = useCallback(async (page: number) => {
    getLectureOwned(page).then((res) => {
      setLectures(res.data.content);
      setTotalPage(res.data.totalPages);
    });
  }, []);

  const debouncedFetchCategories = useMemo(
    () =>
      debounce((value: string) => {
        fetchCategories(value);
      }, 500),
    [fetchCategories]
  );

  useEffect(() => {
    setCurrentPage(1);
    debouncedFetchCategories(searchCategory);
    return () => {
      debouncedFetchCategories.cancel();
    };
  }, [searchCategory, debouncedFetchCategories]);

  useEffect(() => {
    if (selectedCatergory === "all") {
      fetchData(currentPage);
    } else {
      getOwnedLecturesByCategory(selectedCatergory ?? "", currentPage).then(
        (res) => {
          setLectures(res.data.data.content);
          setTotalPage(res.data.data.totalPages);
        }
      );
    }
  }, [currentPage, selectedCatergory, fetchData]);

  useEffect(() => {
    searchDebounced(searchQuery);
    return () => {
      searchDebounced.cancel();
    };
  }, [searchQuery, searchDebounced]);

  return (
    <div className="flex w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      {selectedLecture && (
        <Modal
          title="Warning"
          isOpen
          onClose={() => {
            setSelectedLecture(null);
          }}
        >
          <p>Are you sure you want to delete this quiz?</p>
          <div className="flex w-full items-center justify-end gap-2">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                setSelectedLecture(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                deleteLecture(selectedLecture!)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError("Failed to delete");
                      setSelectedLecture(null);
                      return;
                    }
                    setSelectedLecture(null);
                    if (selectedCatergory === "all") {
                      fetchData(currentPage);
                    } else {
                      getOwnedLecturesByCategory(
                        selectedCatergory ?? "",
                        currentPage
                      ).then((res) => {
                        setLectures(res.data.data.content);
                        setTotalPage(res.data.data.totalPages);
                      });
                    }
                  })
                  .catch(() => {
                    setSelectedLecture(null);
                    showError("Failed to delete");
                  });
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
      <div className="flex w-full flex-col items-center">
        <div className="w-11/12 p-8">
          <div className="flex w-full items-center justify-between">
            <div className="flex w-4/6 items-center gap-10 rounded-full bg-[#F5F5F5] p-1 shadow-xl">
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full border-none bg-transparent text-lg outline-none focus:ring-0"
              />
              <button type="button" className="mr-6">
                <Image src={Search} width={28} height={28} alt="" />
              </button>
            </div>
            <div className="flex items-center">
              <Avatar img="/images/teacher.png" size="md" />
            </div>
          </div>
        </div>

        <div className="flex w-11/12 flex-col gap-3 p-5 px-10">
          <div className="flex w-full items-center justify-between">
            <ManagerButton
              content="Create Lecture"
              onClick={() => {
                router.push("/dashboard/teacher/lectures/create");
              }}
              icon={<IoMdAdd />}
            />
            <DashboardSelection
              options={categories.map(category => ({
                label: category.name,
                value: category.id ?? (category.name === "all" ? "all" : ""),
              }))}
              isSearchable
              placeholder={selectedCatergory}
              onChange={(e: any) => {
                setSelectedCategory(e.value);
              }}
              onValueChange={value => setSearchCategory(value)}
            />
          </div>

          <hr className="w-full" />
          <div className="w-full overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
            <table className="w-full min-w-[700px] table-auto text-left text-sm">
              <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600">
                <tr>
                  <th className="px-4 py-2">STT</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Created Time</th>
                  <th className="px-4 py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lectures && lectures.length > 0
                  ? (
                      lectures.map((item, idx) => {
                        const createdTime = item.createdAtUTC
                          ? item.createdAtUTC.slice(0, 10)
                          : "-";
                        return (
                          <tr
                            key={item.id}
                            className="cursor-pointer border-b last:border-b-0 hover:bg-gray-50"
                            onClick={(e) => {
                              const target = e.target as HTMLElement;
                              if (target.closest("button")) {
                                return;
                              }
                              router.push(`/dashboard/teacher/lectures/${item.id}`);
                            }}
                          >
                            <td className="px-4 py-2 font-medium text-gray-700">
                              {idx +
                              1 +
                              (currentPage - 1) * (lectures?.length || 0)}
                            </td>
                            <td
                              className="max-w-[240px] truncate px-4 py-2"
                              title={item.name}
                            >
                              {item.name}
                            </td>
                            <td className="whitespace-nowrap px-4 py-2">
                              {createdTime}
                            </td>
                            <td className="px-4 py-2">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  type="button"
                                  className="rounded bg-amberGold px-3 py-1 text-xs font-semibold text-black hover:brightness-110"
                                  onClick={() => {
                                    router.push(
                                      `/dashboard/teacher/lectures/${item.id}/edit`
                                    );
                                  }}
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  className="rounded bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600"
                                  onClick={() =>
                                    setSelectedLecture(item.id as string)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )
                  : (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-6 text-center text-gray-500"
                        >
                          No data
                        </td>
                      </tr>
                    )}
              </tbody>
            </table>
          </div>
          <div className="flex justify-center">
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Lectures;
