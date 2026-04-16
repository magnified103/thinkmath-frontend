import { IPDetector } from './ip-detector';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Next.js IP Detection Test</h1>
          <p className="text-gray-600">Component để test việc lấy IP người dùng từ server</p>
        </div>
        <IPDetector />
      </div>
    </main>
  );
}
