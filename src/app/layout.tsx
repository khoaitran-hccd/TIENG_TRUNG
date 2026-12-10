import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { AnalyticsService } from "@/server/services/analytics-service";
import { getSessionFromCookies } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "HANZIPATH — Học tiếng Trung từ con số 0 (A0 đến HSK 3)",
  description:
    "Nền tảng tự học tiếng Trung cá nhân toàn diện dành cho người Việt Nam: Pinyin chuẩn, Flashcards SRS, Luyện viết chữ Hán, Luyện nghe và Thi thử HSK.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let profileName = "Khách";
  let streak = 0;
  const session = await getSessionFromCookies();

  if (session) {
    try {
      const profile = await AnalyticsService.getOrCreateProfile();
      profileName = profile.displayName;
      streak = await AnalyticsService.calculateStreak(profile.id);
    } catch (err) {
      console.error("Lỗi khởi tạo profile trong layout:", err);
    }
  }

  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-brand-500 selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex min-h-screen">
            {session && <Sidebar />}
            <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
              <Header
                displayName={profileName}
                employeeId={session?.employeeId}
                role={session?.role}
                streak={streak}
                isLoggedIn={Boolean(session)}
              />
              <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                {children}
              </main>
            </div>
          </div>
          {session && <BottomNav />}
        </ThemeProvider>
      </body>
    </html>
  );
}
