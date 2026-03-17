import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TravelStay - 世界中のユニークな宿泊先を探そう",
  description: "旅行サイトサンプル - 宿泊施設の検索・予約ができるサービス",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
