"use client";
import type { ClassDto } from "@/types/classes";
import { Avatar } from "flowbite-react";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { getOwnedClasses } from "@/actions/server/classes";
import { LoadingContainer, ManagerButton } from "@/components";
import { ClassCard } from "@/components/features/class";
import { SearchInput } from "@/components/ui/search-input";

function Page() {
  const router = useRouter();
  const [classes, setClasses] = useState<ClassDto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    getOwnedClasses().then((res) => {
      setClasses(res.data ? res.data.content : []);
      setLoading(false);
    });
  }, []);

  const filteredClasses = useMemo(() => {
    if (!searchTerm.trim()) {
      return classes;
    }

    return classes.filter(
      classItem =>
        classItem.name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
          classItem.description
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
    );
  }, [classes, searchTerm]);

  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm("");
  }, []);

  return (
    <LoadingContainer
      loading={loading}
      className="md:w-11/12 lg:w-11/12 xl:w-11/12"
    >
      <div className="flex w-full flex-col items-center">
        <div className="w-11/12 p-8">
          <div className="flex w-full items-center justify-between">
            <div className="w-4/6">
              <SearchInput
                size="xl"
                className="w-full"
                placeholder="Search classes by name or description..."
                onSearch={handleSearch}
              />
            </div>
            <div className="flex items-center">
              <Avatar img="/images/teacher.png" size="md" />
            </div>
          </div>
        </div>
        <div className="flex w-11/12 flex-col gap-3 p-5 px-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-royalBlue">My Class</h2>
            {searchTerm && (
              <div className="flex items-center gap-4">
                <p className="text-sm text-gray-600">
                  Found
                  {' '}
                  {filteredClasses.length}
                  {' '}
                  class
                  {filteredClasses.length !== 1 ? "es" : ""}
                  {searchTerm && ` for "${searchTerm}"`}
                </p>
                <button
                  type="button"
                  onClick={clearSearch}
                  className="text-sm text-gray-500 underline hover:text-gray-700"
                  title="Clear search"
                >
                  Clear
                </button>
              </div>
            )}
          </div>
          <hr className="w-full" />
          <div className="flex w-full justify-between">
            <div className="w-3/4 space-y-4">
              {filteredClasses.length > 0
                ? (
                    filteredClasses.map(item => (
                      <ClassCard key={item.id} classDto={item} />
                    ))
                  )
                : (
                    <div className="py-8 text-center">
                      {searchTerm
                        ? (
                            <div>
                              <p className="mb-2 text-lg text-gray-500">
                                No classes found for "
                                {searchTerm}
                                "
                              </p>
                              <button
                                type="button"
                                onClick={clearSearch}
                                className="text-royalBlue underline hover:text-blue-700"
                              >
                                Clear search to see all classes
                              </button>
                            </div>
                          )
                        : (
                            <p className="text-lg text-gray-500">
                              No classes found. Create your first class!
                            </p>
                          )}
                    </div>
                  )}
            </div>
            <div>
              <ManagerButton
                content="Create New Class"
                onClick={() => {
                  router.push("/teacher/classes/create");
                }}
                icon={<IoMdAdd />}
              />
            </div>
          </div>
        </div>
      </div>
    </LoadingContainer>
  );
}

export default Page;
