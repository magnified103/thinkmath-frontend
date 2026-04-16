'use client';
import Image from 'next/image';
import { IoIosArrowBack } from 'react-icons/io';
import First from '@/assets/icons/features/1st.svg';
import Second from '@/assets/icons/features/2nd.svg';
import Third from '@/assets/icons/features/3rd.svg';
import Account from '@/assets/icons/features/account.svg';
import Class from '@/assets/icons/features/class1.svg';
import School from '@/assets/icons/features/school.svg';
import { DashboardSelection } from '@/components/users/Selection/DashboardSelection';
import { useHeaderHeight } from '@/hooks/useHeaderHeight';

export default function LeaderBoardPage() {
  const headerHeight = useHeaderHeight();

  const data = [
    {
      rank: 1,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 100,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 2,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 90,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 3,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 90,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 4,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 5,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 6,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 7,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 8,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    {
      rank: 9,
      name: 'Nguyễn Tường Vy',
      school: 'Trường Tiểu Học Lý Tự Trọng',
      score: 80,
      time: '17:30 - 08/01/2025',
    },
    // ... thêm dữ liệu nếu cần
  ];
  return (
    <div
      className="flex w-full flex-col"
      style={{
        paddingTop: `${headerHeight}px`,
      }}
    >
      <div className="h-80 w-full bg-[#E1A200]">
        <div className="flex size-full place-content-center items-center bg-[url('/background.png')] px-4">
          <div className="relative flex h-full w-4/5 justify-center gap-6">
            <div className="absolute left-0 z-10 py-10">
              <button
                type="button"
                className="flex items-center rounded-full bg-[#E1A200] px-4 py-2 text-3xl hover:underline"
              >
                <IoIosArrowBack />
                Back
              </button>
            </div>
            <div className="flex h-full w-10/12 justify-center">
              <div className="relative h-full w-80 min-w-80">
                <Image src="/images/ranking.png" alt="" fill sizes="100vw" />
              </div>
              <div className="z-10 flex h-full w-1/2 flex-col items-end justify-center gap-4">
                <h2 className="text-4xl font-bold text-white">LEADERBOARD</h2>
                <DashboardSelection
                  size="sm"
                  placeholder="Tháng 01/2025"
                  options={[
                    { label: 'Tháng 01/2025', value: 'week' },
                    { label: 'Tháng 01/2025', value: 'month' },
                    { label: 'Tháng 01/2025', value: 'year' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-center bg-[#2EC5FE] p-2">
        <div className="flex w-4/5 items-center justify-center">
          <div className="flex w-4/5 items-center gap-10 text-white">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image src={Account} width={15} height={15} alt="" />
              Cá nhân
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image src={Class} width={15} height={15} alt="" />
              Lớp học
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-white px-2"
              style={{
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Image src={School} width={15} height={15} alt="" />
              Trường học
            </button>
          </div>
          <div>
            <DashboardSelection placeholder="Lớp 1" size="sm" options={[]} />
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 w-4/5 rounded-lg">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr>
              <th className="px-4 py-1">Thứ hạng</th>
              <th className="px-4 py-1">Họ và tên</th>
              <th className="px-4 py-1">Trường học</th>
              <th className="px-4 py-1">Điểm số</th>
              <th className="px-4 py-1">Thời gian</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.rank}>
                <td colSpan={5}>
                  <div
                    style={{
                      background:
                        (item.rank === 1
                          && 'linear-gradient(90deg, #FFD700 0%, #F9C234 100%)')
                        || (item.rank === 2
                          && 'linear-gradient(90deg, #C0C0C0 0%, #C0C0C0 100%)')
                        || (item.rank === 3
                          && 'linear-gradient(90deg, #F1DAB9 0%, #B18644 100%)')
                        || 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%)',
                    }}
                    className={`flex items-center rounded-full border border-gray-200 ${
                      index !== data.length - 1 ? 'mb-4' : ''
                    }`}
                  >
                    <div className="relative flex flex-1 items-center py-1">
                      {item.rank === 1
                        ? (
                            <Image
                              className="absolute"
                              src={First}
                              width={40}
                              height={40}
                              alt=""
                            />
                          )
                        : item.rank === 2
                          ? (
                              <Image
                                className="absolute"
                                src={Second}
                                width={40}
                                height={40}
                                alt=""
                              />
                            )
                          : item.rank === 3
                            ? (
                                <Image
                                  className="absolute"
                                  src={Third}
                                  width={40}
                                  height={40}
                                  alt=""
                                />
                              )
                            : (
                                <span className="absolute px-4 text-xl font-bold text-[#3F3C8B]">
                                  {item.rank}
                                </span>
                              )}
                    </div>
                    <div className="relative left-6 flex-1 px-4 py-1">
                      {item.name}
                    </div>
                    <div className="relative left-6 flex-1 px-4 py-1">
                      {item.school}
                    </div>
                    <div className="relative left-12 flex-1 px-4 py-1">
                      {item.score}
                      /100
                    </div>
                    <div className="relative left-2 flex-1 px-4 py-1">
                      {item.time}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
