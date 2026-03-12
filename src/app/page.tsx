"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Library,
  Shield,
  PenLine,
  BarChart3,
  Calendar,
  Heart,
  HandHeart,
  Activity,
  BookOpen,
  BookText,
  ArrowLeft,
} from "lucide-react";
import { GlassCard, QuoteCard, StatsCard } from "@/components/ui/glass-card";
import { ProgressBar, CircularProgress } from "@/components/ui/progress-bar";
import { useProgress } from "@/hooks/use-progress";
import { islamicQuotes } from "@/data";
import { getIslamicDate, formatArabicDate } from "@/lib/utils";

const quickAccessCards = [
  { href: "/quran", label: "الورد القرآني", icon: BookText, color: "from-emerald-600 to-teal-700" },
  { href: "/library/surahs", label: "سور مختارة", icon: BookOpen, color: "from-indigo-500 to-purple-600" },
  { href: "/wird", label: "الورد اليومي", icon: Sparkles, color: "from-emerald-500 to-teal-600" },
  { href: "/adhkar", label: "الأذكار", icon: Shield, color: "from-cyan-500 to-blue-600" },
  { href: "/duas", label: "أدعية الشفاء", icon: HandHeart, color: "from-rose-500 to-red-600" },
  { href: "/library", label: "مكتبة الرقية", icon: Library, color: "from-blue-500 to-indigo-600" },
  { href: "/schedule", label: "الجدول اليومي", icon: Calendar, color: "from-teal-500 to-emerald-600" },
  { href: "/lifestyle", label: "نمط الحياة", icon: Activity, color: "from-purple-500 to-pink-600" },
  { href: "/journal", label: "المذكرات", icon: PenLine, color: "from-amber-500 to-orange-600" },
];

export default function HomePage() {
  const { getTotalCompletedToday, getMonthlyStats, getStreak } = useProgress();
  const [quote, setQuote] = useState("");
  const [todayDate, setTodayDate] = useState("");
  const [islamicDate, setIslamicDate] = useState("");

  useEffect(() => {
    setQuote(islamicQuotes[Math.floor(Math.random() * islamicQuotes.length)]);
    const now = new Date();
    setTodayDate(formatArabicDate(now));
    setIslamicDate(getIslamicDate(now));
  }, []);

  const stats = getMonthlyStats;
  const streak = getStreak();
  const completedToday = getTotalCompletedToday();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Welcome Section */}
      <section className="animate-fade-in">
        <div className="gradient-hero rounded-3xl p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-primary/5 rounded-full -translate-x-20 -translate-y-20" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-primary/5 rounded-full translate-x-30 translate-y-30" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm text-primary font-medium">رقيتي</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              السلام عليكم ورحمة الله
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mb-4">
              ابدأ يومك بالرقية الشرعية وتحصين نفسك بإذن الله
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{todayDate}</span>
              {islamicDate && (
                <>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span>{islamicDate}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in stagger-1">
        <StatsCard
          title="مكتمل اليوم"
          value={completedToday}
          icon={<Sparkles className="w-5 h-5" />}
          subtitle="عنصر"
        />
        <StatsCard
          title="أيام متتالية"
          value={streak}
          icon={<BarChart3 className="w-5 h-5" />}
          subtitle="يوم"
        />
        <StatsCard
          title="نشاط الشهر"
          value={`${stats.adherencePercentage}%`}
          icon={<Calendar className="w-5 h-5" />}
          subtitle={`${stats.daysWithActivity} يوم`}
        />
        <StatsCard
          title="إجمالي المكتمل"
          value={stats.totalCompleted}
          icon={<BookOpen className="w-5 h-5" />}
          subtitle="هذا الشهر"
        />
      </section>

      {/* Daily Progress */}
      <section className="animate-fade-in stagger-2">
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">التقدم اليومي</h2>
            <CircularProgress value={completedToday} max={20} size={60}>
              <span className="text-xs font-bold">{Math.min(Math.round((completedToday / 20) * 100), 100)}%</span>
            </CircularProgress>
          </div>
          <ProgressBar
            value={completedToday}
            max={20}
            label="الأهداف اليومية"
            size="md"
          />
        </GlassCard>
      </section>

      {/* Quick Access */}
      <section className="animate-fade-in stagger-3">
        <h2 className="text-xl font-bold text-foreground mb-4">الوصول السريع</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {quickAccessCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Link key={card.href} href={card.href}>
                <div
                  className="group relative rounded-2xl p-5 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-white/5 rounded-full" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{card.label}</h3>
                    <ArrowLeft className="w-4 h-4 text-white/60 mt-2 group-hover:translate-x-[-4px] transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Islamic Quote */}
      <section className="animate-fade-in stagger-4">
        {quote && <QuoteCard quote={quote} />}
      </section>

      {/* About Ruqyah */}
      <section className="animate-fade-in stagger-5">
        <GlassCard hover={false}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2">ما هي الرقية الشرعية؟</h2>
              <p className="text-muted-foreground leading-relaxed">
                الرقية الشرعية هي العلاج بالقرآن الكريم والأدعية النبوية الصحيحة،
                وهي سنة ثابتة عن النبي ﷺ. تشمل قراءة آيات القرآن والأدعية المأثورة
                على المريض أو على الماء والزيت للاستشفاء بإذن الله تعالى.
              </p>
              <Link
                href="/types"
                className="inline-flex items-center gap-2 mt-3 text-primary font-medium text-sm hover:underline"
              >
                تعرف على المزيد
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
