import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import { AccountProvider } from "./contexts/AccountContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Discord - SSyncSpace",
  description: "The SSyncSpace discord space",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col h-full">
        <AccountProvider>
          <Header />
          <div className="flex divide-gray-800 divide-x-2 h-full">
            <Navbar />
            {children}
          </div>
        </AccountProvider>
      </body>
    </html>
  );
}
