import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deer Designer Family Law",
  description: "Family law attorneys serving North Carolina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}