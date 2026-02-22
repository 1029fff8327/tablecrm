import "./globals.css";

import { Toaster } from "@/components/ui/sonner";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-[#eef1f5]">
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}