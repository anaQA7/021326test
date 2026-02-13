import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discover Unique Stays - Property Discovery",
  description: "Find and book unique vacation rentals, homes, and experiences around the world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
