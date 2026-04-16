'use client';

import type { LectureDetail } from '@/types';
import type { LectureCategory } from '@/types/lecture-category';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { getLectureDetail } from '@/actions/server/lecture';
/**
 * LƯU Ý
 * Chua có type chuẩn chỉnh vì code gấp nên sáng mai sẽ bổ sung type sau
 */
import { getLectureByCategory } from '@/actions/server/lecture/getLectureByCategory';
import { getLectureCategoriesByLevel } from '@/actions/server/lecture/getLectureCategoriesByLevel';
import { getLectureMetadataDownload } from '@/actions/server/lecture/getLectureMetadataDownload';
import Cup from '@/assets/icons/features/cup.svg';
import Youtube from '@/assets/icons/features/youtube.svg';
import { Modal } from '@/components/basics';
import { Avatar } from '@/components/users/Avatar';
import { showError } from '@/utils';

type Lecture = {
  level: string;
};

function Lectures({ level }: Lecture) {
  const [currentWeek, setCurrentWeek] = useState('');
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  // để tạm any mai update sau
  const [categories, setCategories] = useState<LectureCategory[]>();
  const [lectures, setLectures] = useState<LectureDetail[]>([]);
  const [scroll] = useState(false);

  function downloadHandler(lecture: LectureDetail) {
    getLectureMetadataDownload(lecture.id || '')
      .then((blob) => {
        console.log(blob);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${lecture.name}.zip`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((err) => {
        showError(err.message);
      });
  }

  useEffect(() => {
    getLectureCategoriesByLevel(level).then((res) => {
      setCategories(res.data.content);
      setCurrentWeek(res.data.content[0].id);
      getLectureByCategory(res.data.content[0].id).then((res) => {
        setLectures(
          res.data.data.content.filter(
            (item: { level: string }) => `${item.level}` === level,
          ),
        );
      });
    });
  }, [level]);
  return (
    <div className="flex w-full justify-center">
      <Modal isOpen={videoUrls.length > 0} onClose={() => setVideoUrls([])}>
        {videoUrls.map(url => (
          <div key={url} className="flex w-full flex-col items-center">
            <div className="flex items-center gap-4">
              <p className="rounded-lg bg-slate-200 px-3 py-1">VIDEO</p>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="line-clamp-1 w-full overflow-hidden whitespace-nowrap"
              >
                {url.split('/').pop()}
              </a>
            </div>
          </div>
        ))}
      </Modal>
      <div className="mt-16 flex w-fit flex-col gap-4">
        <div className="relative flex w-fit items-center rounded-full border border-[#00000080] px-4 text-[18px] font-bold">
          <span>Basic</span>
          <span
            className="translate-x-4 rounded-full bg-[#E2E9FA] p-1 px-4 text-[#3F3C8B]"
            style={{
              width: 'fit-content',
            }}
          >
            Change
          </span>
        </div>
        <div>
          {categories?.map(data => (
            <div key={data.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => {
                  getLectureByCategory(data.id || '').then((res) => {
                    setLectures(
                      res.data.data.content.filter(
                        (item: { level: string }) => `${item.level}` === level,
                      ),
                    );
                  });
                  setCurrentWeek(data.id || '');
                }}
                className="flex items-center p-2 text-base font-bold"
                style={{
                  borderColor: data.id === currentWeek ? '#3F3C8B' : '#D9D9D9',
                  borderLeftWidth: data.id === currentWeek ? '7px' : '4px',
                  borderLeftStyle: 'solid',
                }}
              >
                <span>{data.name}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex w-[70%] flex-col items-center p-4 px-20 pt-[60px]">
        <div className="flex w-4/5 justify-center gap-10 pt-6">
          <h2 className="text-xl font-bold text-royalBlue">My Challenge</h2>
        </div>
        <div className="flex w-full flex-col gap-4 pb-20 pt-10">
          <div className="grid min-w-full grid-cols-4 p-2 text-left text-sm font-bold">
            <div className="py-1">Order</div>
            <div className="py-1">Lecture</div>
            <div className="py-1 text-end">Preview</div>
            <div className="px-3 py-1 text-end">Download</div>
          </div>

          {lectures?.map((item, index) => (
            <div
              key={item.name}
              className="flex w-full items-center justify-between gap-4 rounded-full border bg-white px-3 py-1 font-bold"
            >
              <span>{index + 1}</span>
              <span className="flex-1 pl-4">{item.name}</span>
              <Image src={Youtube} width={26} height={26} alt="Youtube" />
              <div className="h-full border-r border-[#0000004D]"></div>
              <div>
                <button
                  type="button"
                  className="rounded-full bg-royalBlue px-3 text-white"
                  onClick={() => {
                    getLectureDetail(item.id || '').then((res) => {
                      if (res.data) {
                        const checker = res.data.metadata.filter(
                          (item: { type: string }) => item.type === 'VIDEO',
                        );
                        if (checker.length > 0) {
                          setVideoUrls(
                            checker.map(
                              (item: { dataLink: string }) => item.dataLink,
                            ),
                          );
                        } else {
                          downloadHandler(item);
                        }
                      }
                    });
                  }}
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="fixed right-0 top-[190px] h-[calc(100vh-134px)] w-[220px]">
        <div
          className="flex flex-col items-center justify-center gap-4 rounded-bl-3xl bg-white px-3 py-4 drop-shadow-xl"
          style={{
            borderTopLeftRadius: scroll ? '1rem' : '0',
            transition: 'border-top-left-radius 0.3s',
          }}
        >
          <Avatar />
          <div className="flex w-full items-center justify-center gap-2 border-b border-b-[#0000004D] p-1 px-4 text-xl text-[#8F8F8F]">
            <Image src={Cup} width={50} height={50} alt="Star" />
            <span>TOP 10</span>
          </div>
          <button
            type="button"
            className="rounded-full bg-[#3F3C8B] p-1 px-4 text-lg font-bold text-white"
          >
            Leaderboard
          </button>
          {/* <div className="flex items-end gap-4 p-1 px-6 font-bold">
            <Image src={Calendar} width={56} height={42} alt="" />
            <span className="text-xl text-[#8F8F8F]">Deadline</span>
          </div>
          <div className="flex flex-col">
            {Array.from({ length: 5 }, (_, i) => (
              <DeadlineNotice
                key={i}
                time="17h-08/01/2025"
                content="Nộp bài tập về nhà môn Toán học"
              />
            ))}
          </div> */}
        </div>
      </div>
    </div>
  );
}

export { Lectures };
