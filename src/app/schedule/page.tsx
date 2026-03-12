"use client";

import { Clock, Sun, Moon, CloudMoon } from "lucide-react";
import { RoutineTable } from "@/components/ui/routine-table";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useProgress } from "@/hooks/use-progress";
import { dailySchedule } from "@/data";

export default function SchedulePage() {
    const { isCompleted, toggleItem, getCategoryProgress } = useProgress();

    const allItems = [
        ...dailySchedule.morning,
        ...dailySchedule.evening,
        ...dailySchedule.beforeSleep,
    ];

    const morningCompleted = dailySchedule.morning
        .filter((item) => isCompleted("schedule", item.id))
        .map((item) => item.id);
    const eveningCompleted = dailySchedule.evening
        .filter((item) => isCompleted("schedule", item.id))
        .map((item) => item.id);
    const beforeSleepCompleted = dailySchedule.beforeSleep
        .filter((item) => isCompleted("schedule", item.id))
        .map((item) => item.id);

    const allCompleted = [
        ...morningCompleted,
        ...eveningCompleted,
        ...beforeSleepCompleted,
    ];

    const overallProgress = getCategoryProgress("schedule", allItems.length);

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">الجدول اليومي</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    نظم يومك مع برنامج الرقية اليومي الشامل
                </p>
            </div>

            {/* Overall Progress */}
            <div className="glass-card rounded-2xl p-6 animate-fade-in stagger-1">
                <ProgressBar
                    value={overallProgress}
                    label="التقدم الكلي اليومي"
                    size="lg"
                />
                <p className="text-xs text-muted-foreground mt-2">
                    {allCompleted.length} من {allItems.length} مهمة مكتملة
                </p>
            </div>

            {/* Schedule Tables */}
            <div className="space-y-4 animate-fade-in stagger-2">
                <RoutineTable
                    title="الفترة الصباحية"
                    icon={<Sun className="w-5 h-5" />}
                    items={dailySchedule.morning}
                    completedItems={morningCompleted}
                    onToggle={(id) => toggleItem("schedule", id)}
                />

                <RoutineTable
                    title="الفترة المسائية"
                    icon={<Moon className="w-5 h-5" />}
                    items={dailySchedule.evening}
                    completedItems={eveningCompleted}
                    onToggle={(id) => toggleItem("schedule", id)}
                />

                <RoutineTable
                    title="قبل النوم"
                    icon={<CloudMoon className="w-5 h-5" />}
                    items={dailySchedule.beforeSleep}
                    completedItems={beforeSleepCompleted}
                    onToggle={(id) => toggleItem("schedule", id)}
                />
            </div>
        </div>
    );
}
