"use client";

import "../styles/globals.css";
import Header from "./components/Header";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // ไม่แสดง Header ในหน้าเหล่านี้
  const noHeaderPaths = [
    "/Website-Desing-Shirt/login",
    "/Website-Desing-Shirt/register",
  ];
  const shouldShowHeader = !noHeaderPaths.includes(pathname);

  return (
    <html lang="th">
      <body>
        {shouldShowHeader && <Header />}
        <main>{children}</main>
      </body>
    </html>
  );
}