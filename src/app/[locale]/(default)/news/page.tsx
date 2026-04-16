import Image from "next/image";
import React from 'react';

const BlogListing = () => {
  const blogPosts = [
    {
      id: 1,
      title: '150 thí sinh xuất sắc nhất cả nước đã sẵn sàng tranh tài tại Vòng Chung kết H...',
      category: 'Chung kết toàn quốc',
      description: 'Trải qua các vòng thi cấp tỉnh, thành, Vòng Sơ khảo và Vòng Khu vực, vượt qua hàng ngàn thí sinh khác, 150 thí sinh xuất sắc nhất cả nước đã sẵn sàng tra...',
      imageUrl: '/images/news.jpg',
      hasColorHeader: false,
    },
    {
      id: 2,
      title: 'CÔNG BỐ DANH SÁCH PHỎNG VẤN CHUNG KẾT TOÀN QUỐC BẢNG A, B, C',
      category: 'Chung kết toàn quốc',
      description: 'Hội đồng thi Vòng Chung kết Hội thi Tin học trẻ toàn quốc lần thứ XXVII, năm 2021 công bố danh sách và lịch thi bảng lập trình A, B, C ...',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #4A90E2 0%, #7B68EE 100%)',
    },
    {
      id: 3,
      title: 'HƯỚNG DẪN THAM GIA HỆ THỐNG THI TRỰC TUYẾN CHUNG KẾT TOÀ...',
      category: 'Chung kết toàn quốc',
      description: 'Hướng dẫn tham gia hệ thống thi trực tuyến Chung kết toàn quốc Hội thi Tin học trẻ toàn quốc lần thứ XXVII, năm 2021 dành cho thí sinh các bảng A, B, ...',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #5A6268 0%, #495057 100%)',
    },
    {
      id: 4,
      title: 'QUY CHẾ THI TRỰC TUYẾN CHUNG KẾT TOÀN QUỐC',
      category: 'Chung kết toàn quốc',
      description: 'Quy chế này áp dụng với tất cả thí sinh tham gia Chung kết Hội thi Tin học trẻ toàn quốc theo hình thức trực tuyến.',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #2E86AB 0%, #A23B72 100%)',
    },
    {
      id: 5,
      title: 'THÔNG BÁO LỊCH TRÌNH CHI TIẾT CHUNG KẾT TOÀN QUỐC',
      category: 'Hội thi Tin học trẻ toàn quốc',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #17A2B8 0%, #138496 100%)',
    },
    {
      id: 6,
      title: 'CÔNG BỐ KẾT QUẢ VÒNG KHU VỰC VÀ DANH SÁCH THAM GIA VÒNG CHUNG KẾT TOÀN QUỐC',
      category: 'Hội thi Tin học trẻ toàn quốc',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #4A90E2 0%, #7B68EE 100%)',
    },
    {
      id: 7,
      title: 'KẾT QUẢ VÒNG KHU VỰC BÀI THI LẬP TRÌNH BẢNG A, B, C',
      category: 'Hội thi Tin học trẻ toàn quốc',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #5A6268 0%, #495057 100%)',
    },
    {
      id: 8,
      title: 'DANH SÁCH PHỎNG VẤN BẢNG C - VÒNG KHU VỰC',
      category: 'Hội thi Tin học trẻ toàn quốc',
      imageUrl: '/images/news.jpg',
      hasColorHeader: true,
      headerBg: 'linear-gradient(135deg, #2E86AB 0%, #A23B72 100%)',
    },
  ];

  return (
    <div className="my-32 flex w-full justify-center">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-left text-2xl font-semibold text-gray-800">News list</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map(post => (
            <div key={post.id} className="overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
              {/* Header Section with Image */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  width="260"
                  height="160"
                  src={post.imageUrl}
                  alt={post.title}
                  className="size-full object-cover"
                />

                {/* Overlay with gradient background */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-4"
                >
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4">
                <h2 className="mb-3 line-clamp-2 text-sm font-medium leading-tight text-gray-900">
                  {post.title}
                </h2>

                <div className="mb-3 flex items-center">
                  <div className="mr-2 size-3 shrink-0 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-600">{post.category}</span>
                </div>

                {post.description && (
                  <p className="line-clamp-4 text-xs leading-relaxed text-gray-600">
                    {post.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogListing;
