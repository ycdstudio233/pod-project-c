import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POD 7 — Your Space, Redefined",
  description:
    "Modular living pods designed for anywhere. Configure your pod and start your project.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
