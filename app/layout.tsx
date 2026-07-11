import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/context/query-provider";
import { AuthProvider } from "@/context/auth-context";
import { AppProvider } from "@/context/app-context";
import { LayoutWrapper } from "@/components/layout/layout-wrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DesaHub",
  description: "Platform digital koperasi desa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} overflow-hidden antialiased`}>
        <QueryProvider>
          <AuthProvider>
            <AppProvider>
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
            </AppProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
