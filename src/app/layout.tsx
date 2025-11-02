import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Realtime Analytics Dashboard",
  description: "Live-updating mock analytics with charts and KPIs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
