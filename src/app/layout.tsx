import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "심야약국 찾기 | 전국 야간·24시 약국 검색",
  description:
    "주소, 요일, 영업시간으로 전국 심야약국을 빠르게 검색하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="min-h-full font-[Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif] antialiased">
        {children}
      </body>
    </html>
  );
}
