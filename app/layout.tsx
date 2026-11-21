import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@mantine/core/styles.layer.css";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { theme } from "@/theme";
import { MSWProvider } from "./mocks/MSWProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eLearn Platform",
  description: "Learning courses platform for students and instructors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      {...mantineHtmlProps}
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <ColorSchemeScript forceColorScheme="light" />
      </head>
      <body className="min-h-full flex flex-col">
        <MSWProvider>
          <MantineProvider theme={theme} forceColorScheme="light">
            {children}
          </MantineProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
