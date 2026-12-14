
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tara Miss U | Dolce Yus",
  description: "Tiramisu made to be missed. Discover Tara Miss U.",
  applicationName: "Tara Miss U",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
