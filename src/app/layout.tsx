import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simulasi CAT CPNS - Portal Latihan Ujian SKD Resmi BKN",
  description: "Platform latihan dan simulasi ujian CAT CPNS SKD terlengkap dengan waktu 100 menit, penilaian passing grade otomatis, dan pembahasan soal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col font-sans bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
