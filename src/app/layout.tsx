import type { Metadata } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TopNav, MobileBottomNav } from "@/components/layout/navigation";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "رقيتي - رفيق الشفاء بالرقية الشرعية",
  description: "تطبيق رقيتي لمتابعة الرقية الشرعية اليومية والأذكار والحماية الروحية. دليلك الشامل للشفاء بإذن الله.",
  keywords: ["رقية شرعية", "أذكار", "علاج السحر", "علاج العين", "حماية روحية", "إسلام"],
  openGraph: {
    title: "رقيتي - رفيق الشفاء بالرقية الشرعية",
    description: "تطبيق رقيتي لمتابعة الرقية الشرعية اليومية والأذكار والحماية الروحية",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} ${amiri.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pb-20 lg:pb-0">
              {children}
            </main>
            <MobileBottomNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
