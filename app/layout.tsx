import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arava Hithesh Prem — Full Stack Developer & Cloud Engineer",
  description:
    "Portfolio of Arava Hithesh Prem — B.Tech CSE at VIT-AP. Full Stack Developer (React, FastAPI, PostgreSQL), AWS Certified, MongoDB Certified. TCS CodeVita Round 2 Qualifier.",
  keywords: [
    "Arava Hithesh Prem",
    "Full Stack Developer",
    "React Developer",
    "FastAPI",
    "AWS Cloud",
    "Portfolio",
    "VIT-AP",
    "Python Developer",
  ],
  authors: [{ name: "Arava Hithesh Prem" }],
  openGraph: {
    title: "Arava Hithesh Prem — Full Stack Developer",
    description: "Cinematic developer portfolio — Building scalable, secure applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
