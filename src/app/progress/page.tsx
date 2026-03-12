"use client";

import { BarChart3, Calendar, Flame, TrendingUp, CheckCircle } from "lucide-react";
import { StatsCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { CalendarHeatmap } from "@/components/ui/calendar-heatmap";
import { useProgress } from "@/hooks/use-progress";
import { useMemo } from "react";

export default function ProgressPage() {
    const { getMonthlyStats, getStreak, progressData, getTotalCompletedToday } = useProgress();
    const stats = getMonthlyStats;
    const streak = getStreak();
    const completedToday = getTotalCompletedToday();

    // Convert progress data to heatmap format
    const heatmapData = useMemo(() => {
        const data: Record<string, number> = {};
        Object.entries(progressData).forEach(([date, dayData]) => {
            const total = Object.values(dayData).reduce(
                (sum, items) => sum + items.length,
                0
            );
            if (total > 0) data[date] = total;
        });
        return data;
    }, [progressData]);

    // Category breakdown
    const categoryStats = useMemo(() => {
        const today = new Date().toISOString().split("T")[0];
        const todayData = progressData[today] || {};
        return [
            { label: "الورد اليومي", completed: (todayData["wird"] || []).length, total: 10 },
            { label: "أذكار الصباح", completed: (todayData["morning-adhkar"] || []).length, total: 6 },
            { label: "أذكار المساء", completed: (todayData["evening-adhkar"] || []).length, total: 6 },
            { label: "الجدول اليومي", completed: (todayData["schedule"] || []).length, total: 14 },
        ];
    }, [progressData]);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">تتبع التقدم</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    راقب تقدمك الشهري وحافظ على استمراريتك
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in stagger-1">
                <StatsCard
                    title="مكتمل اليوم"
                    value={completedToday}
                    icon={<CheckCircle className="w-5 h-5" />}
                    subtitle="عنصر"
                />
                <StatsCard
                    title="أيام متتالية"
                    value={streak}
                    icon={<Flame className="w-5 h-5" />}
                    subtitle="يوم"
                />
                <StatsCard
                    title="نسبة الالتزام"
                    value={`${stats.adherencePercentage}%`}
                    icon={<TrendingUp className="w-5 h-5" />}
                    subtitle="هذا الشهر"
                />
                <StatsCard
                    title="أيام النشاط"
                    value={stats.daysWithActivity}
                    icon={<Calendar className="w-5 h-5" />}
                    subtitle={`من ${stats.daysInMonth} يوم`}
                />
            </div>

            {/* Monthly Progress Bar */}
            <div className="glass-card rounded-2xl p-6 animate-fade-in stagger-2">
                <h2 className="text-lg font-bold text-foreground mb-4">التقدم الشهري</h2>
                <ProgressBar
                    value={stats.adherencePercentage}
                    label="نسبة الالتزام الشهري"
                    size="lg"
                />
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                    <span>إجمالي المكتمل: {stats.totalCompleted} عنصر</span>
                    <span>{stats.daysWithActivity} يوم نشط من {stats.daysInMonth}</span>
                </div>
            </div>

            {/* Category Breakdown */}
            <div className="glass-card rounded-2xl p-6 animate-fade-in stagger-3">
                <h2 className="text-lg font-bold text-foreground mb-4">تفصيل اليوم</h2>
                <div className="space-y-4">
                    {categoryStats.map((cat) => (
                        <ProgressBar
                            key={cat.label}
                            value={cat.completed}
                            max={cat.total}
                            label={cat.label}
                            size="sm"
                        />
                    ))}
                </div>
            </div>

            {/* Calendar Heatmap */}
            <div className="animate-fade-in stagger-4">
                <CalendarHeatmap data={heatmapData} />
            </div>

            {/* Consistency Score */}
            <div className="gradient-primary rounded-2xl p-8 text-center relative overflow-hidden animate-fade-in stagger-5">
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-white/5 rounded-full" />
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full" />
                <div className="relative z-10">
                    <h3 className="text-lg font-medium text-white/80 mb-2">درجة الاستمرارية</h3>
                    <p className="text-5xl font-bold text-white mb-2">{stats.adherencePercentage}%</p>
                    <p className="text-white/70 text-sm">
                        {stats.adherencePercentage >= 80
                            ? "ما شاء الله! أداء ممتاز، استمر!"
                            : stats.adherencePercentage >= 50
                                ? "أداء جيد! حاول زيادة الالتزام"
                                : "ابدأ رحلتك اليوم وسترى التغيير بإذن الله"}
                    </p>
                </div>
            </div>
        </div>
    );
}
