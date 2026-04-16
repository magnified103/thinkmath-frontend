"use client";
import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoMdMore } from "react-icons/io";
import { deleteLecture } from "@/actions/server/lecture/deleteLecture";
import { svgDecorate } from "@/assets/icons/svgsDecorate";
import { Portal } from "@/components/ui/portal";
import { DATE_FORMAT } from "@/constants";
import { showError, showMessageSuccess } from "@/utils";

export type LectureListItemProps = {
  name: string;
  lectureId: string;
  openAt: Date;
  closeAt: Date;
  classId?: string;
};

export function LectureListItem({
  lectureId,
  name,
  openAt,
  closeAt,
  classId,
}: LectureListItemProps) {
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [toggleMenu, setToggleMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (toggleMenu && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + window.scrollY,
        left: rect.right - 120 + window.scrollX, // 120px là width của menu
      });
    }
  }, [toggleMenu]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setToggleMenu(false);
      }
    };

    if (toggleMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [toggleMenu]);

  return (
    <>
      <button
        type="button"
        className="relative flex items-center justify-between gap-3 border-b px-3 py-2 hover:bg-gray-100"
      >
        <button
          type="button"
          onClick={() => {
            router.push(`/dashboard/teacher/lectures/${lectureId}`);
          }}
          className="flex items-center gap-2"
        >
          <Image
            src={svgDecorate.DOCUMENT}
            width={30}
            height={30}
            alt="document"
          />
          {name}
          <span className="text-slate-500">
            {format(openAt, DATE_FORMAT.DMY_SPLIT_HM)}
            {' '}
            -
            {" "}
            {format(closeAt, DATE_FORMAT.DMY_SPLIT_HM)}
          </span>
        </button>
        <button
          ref={buttonRef}
          type="button"
          className="rounded-full p-1 hover:bg-slate-300"
          onClick={() => {
            setToggleMenu(!toggleMenu);
          }}
        >
          <IoMdMore size={18} />
        </button>
      </button>

      {toggleMenu && (
        <Portal>
          <div
            ref={menuRef}
            className="fixed z-50 w-[120px] rounded-lg border bg-white p-2 shadow-lg"
            style={{
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`,
            }}
          >
            <button
              type="button"
              className="w-full rounded px-2 py-1 text-left text-sm hover:bg-gray-200"
              onClick={() => {
                router.push(
                  `/dashboard/teacher/lectures/${lectureId}/edit${
                    classId ? `?classId=${classId}` : ""
                  }`
                );
                setToggleMenu(false);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="w-full rounded px-2 py-1 text-left text-sm hover:bg-gray-200"
              onClick={() => {
                deleteLecture(lectureId).then((res) => {
                  if ((res as any).data.success === false) {
                    showError("Failed to delete lecture");
                    return;
                  }

                  showMessageSuccess("Successfully");
                  window.location.reload();
                });
                setToggleMenu(false);
              }}
            >
              Delete
            </button>
          </div>
        </Portal>
      )}
    </>
  );
}
