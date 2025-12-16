import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "X Analytics - Profile Stats Dashboard",
  description: "Analyze your X (Twitter) profile statistics and engagement metrics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
