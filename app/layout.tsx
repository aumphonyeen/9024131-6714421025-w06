import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "University Service Request",
  description: "Internal university service request system",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
