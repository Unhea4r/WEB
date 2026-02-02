import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WEB Starter",
  description: "Next.js App Router + Prisma starter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
