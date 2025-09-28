import './globals.css';
import type { Metadata } from 'next';
import GSAPProvider from '@/components/GSAPProvider';

export const metadata: Metadata = {
  title: 'Inertia — CGI / Motion Design',
  description: 'Creative studio specialising in CGI, Animation and Design',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GSAPProvider>{children}</GSAPProvider>
      </body>
    </html>
  );
}