import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "지유의 오답노트",
  description: "AI가 만들어주는 맞춤형 오답 문제집",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-gray-100">{children}</body>
    </html>
  );
}
