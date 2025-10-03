import { Inter } from 'next/font/google';
import './globals.css';
import SessionProvider from '@/components/providers/SessionProvider';
import { auth } from '@/lib/auth';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'CLAT Prep - Modern Exam Preparation Platform',
  description: 'Master CLAT 2026 with AI-powered practice, mock tests, and smart analytics',
};

export default async function RootLayout({ children }) {
  const session = await auth();
  
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
