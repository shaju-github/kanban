import type { Metadata } from 'next';
import './globals.css';
import UserMenu from '@/components/auth/UserMenu';

export const metadata: Metadata = {
  title: 'CS CRM Team Management',
  description: 'Project management board',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col antialiased">
        <header className="bg-primary shrink-0 px-6 py-4 flex items-center gap-3 shadow-md">
          <div className="w-1 h-6 bg-orange rounded-full" />
          <h1 className="text-white font-semibold text-lg tracking-wide">CS CRM Team Management</h1>
          <UserMenu />
        </header>
        <main className="flex-1 bg-gray-light overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
