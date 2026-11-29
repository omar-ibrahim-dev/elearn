import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryClient } from "@tanstack/react-query";
import "@mantine/core/styles.layer.css";
import { mantineHtmlProps } from "@mantine/core";
import { Providers } from "./Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eLearn Platform",
  description: "Learning courses platform for students and instructors.",
};

const queryClient = new QueryClient();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      {...mantineHtmlProps}
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <head></head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
