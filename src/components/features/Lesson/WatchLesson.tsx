"use client";

import type { LectureDetail } from "@/types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { twMerge } from "tailwind-merge";
import { getLectureDetail } from "@/actions/server/lecture";
import bgContent from "@/assets/images/lesson/bg-content-lesson.png";
import { LoadingContainer } from "@/components";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { YoutubePlayer } from "@/components/features/Lesson/YoutubePlayer";
import { useHeaderHeight } from "@/hooks";
import { Notify } from "./Notify";

const PdfReader = dynamic(
  () => import('../../basics/PDF/pdf-reader'),
  { ssr: false }
);

type Props = {
  lectureId: string;
};

const WatchLesson = ({ lectureId }: Props) => {
  const searchParams = useSearchParams();
  const className = searchParams.get('className') || '';
  const [loading, setLoading] = useState(true);
  const [lecture, setLecture] = useState<LectureDetail | null>(null);
  const [showContent, setShowContent] = useState(true);
  const height = useHeaderHeight();

  useEffect(() => {
    const getLectureInfo = async () => {
      setLoading(true);
      const res = await getLectureDetail(lectureId);
      setLecture(res.data);
      setLoading(false);
    };

    getLectureInfo().then();
  }, [lectureId]);

  return (
    <LoadingContainer
      loading={loading}
      className="w-full"
      style={{
        marginTop: `${height}px`,
      }}
    >
      <TitleBar title={`Class ${className}`} />
      {/* BODY */}
      <div className="relative">
        <div className="relative aspect-[16/10]">
          <Image
            src={bgContent}
            alt="Background"
            priority
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </div>

        {/* VIDEO */}

        <div
          className={twMerge(
            "absolute top-0 mt-16 w-full flex gap-10 max-xl:px-12 max-md:gap-3 xl:px-28",
            lecture && lecture.metadata.length > 0 ? "justify-between" : "justify-center",
          )}
        >
          {lecture &&
            lecture.metadata !== undefined &&
            lecture.metadata.length > 0 && (
            <div className="w-3/5 min-w-[560px] flex-1 max-md:m-auto">
              {lecture &&
                lecture.metadata.length > 0 &&
                lecture.metadata[0].type === "PDF"
                ? (
                    <PdfReader
                      url={lecture?.metadata[0].dataLink || "/PDF.pdf"}
                    />
                    // <Flipbook
                    //   pdfUrl={lecture?.metadata[0].dataLink || "/PDF.pdf"}
                    // />
                  )
                : (
                    <YoutubePlayer
                      videoId={
                        lecture?.metadata[0].dataLink.replace(
                          /.*[?&]v=([^&]+).*/,
                          "$1"
                        ) || "AYrk1K6gXZc"
                      }
                    />
                  )}
            </div>
          )}

          {/* Content Panel with Toggle Button */}
          <div className={twMerge(
            "flex flex-col gap-4 h-full",
            showContent ? 'h-full w-[450px]' : 'w-[100px]'
          )}
          >
            <button
              type="button"
              onClick={() => setShowContent(!showContent)}
              className={twMerge(
                "w-fit group flex items-center gap-2 px-3 py-2 rounded-lg",
                "bg-blue-600 hover:bg-blue-700 text-white",
                "transition-all duration-300 ease-in-out",
                "shadow-lg hover:shadow-xl text-sm font-medium",
              )}
            >
              {showContent
                ? (
                    <>
                      <IoEyeOff className="size-4" />
                      <span className="hidden lg:inline">Hide</span>
                    </>
                  )
                : (
                    <>
                      <IoEye className="size-4" />
                      <span className="hidden lg:inline">Show</span>
                    </>
                  )}
            </button>
            {/* Content Panel */}
            <div
              className={twMerge(
                "transition-all duration-500 ease-in-out flex-0",
                showContent ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none",
              )}
            >
              <Notify content={lecture?.content || ""} />
            </div>
          </div>
        </div>
      </div>
    </LoadingContainer>
  );
};

export { WatchLesson };
