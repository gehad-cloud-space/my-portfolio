import type { Metadata } from "next";
import { Inter } from "next/font/google";

// Import global CSS. TypeScript may complain about side-effect css imports in some setups;
// ignore the next line to avoid the "Cannot find module or type declarations for side-effect import" error.
// @ts-ignore
import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gehad Gamal | DevOps Engineer",
  description: "Modern DevOps Solutions, Cloud Native Infrastructure, and CI/CD pipelines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
