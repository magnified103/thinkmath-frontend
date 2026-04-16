import type { ReactNode } from 'react';
import { AdminHeader } from '@/components/layout/header';
import { AdminSidebar } from '@/components/layout/sidebar';

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Admin dashboard for managing the application',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col bg-[url('/background.png')] bg-cover bg-repeat">
      <AdminHeader />
      <main className="flex flex-1 overflow-hidden">
        <AdminSidebar />
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
