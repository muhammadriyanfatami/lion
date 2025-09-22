import type { Metadata } from "next";
import './globals.css'

export const metadata: Metadata = {
  title: "Lion",
  description: "Layanan pengiriman cepat, aman, dan terpercaya",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
