import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { PersonalizeProvider } from "@/components/context/PersonalizeContext";
import { getDarkThemeCss } from "@/lib/theme";

export const metadata: Metadata = {
  title: "NewsNook",
  description: "Your daily news digest – curated stories in one place.",
};

const darkThemeCss = getDarkThemeCss();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="flex flex-col h-screen overflow-hidden">
        <style dangerouslySetInnerHTML={{ __html: darkThemeCss }} />
        <PersonalizeProvider>
          <Header />
          <main className="flex flex-1 min-h-0 w-full overflow-hidden">
            <LeftSidebar />
            <div className="flex-1 min-w-0 overflow-y-auto flex flex-col">
              <div className="flex-1">{children}</div>
              <Footer />
            </div>
            <RightSidebar />
          </main>
        </PersonalizeProvider>
      </body>
    </html>
  );
}
