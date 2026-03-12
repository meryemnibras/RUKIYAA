"use client";

import { cn } from "@/lib/utils";

interface CalendarHeatmapProps {
    data: Record<string, number>;
    className?: string;
}

export function CalendarHeatmap({ data, className }: CalendarHeatmapProps) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay();

    const monthName = now.toLocaleDateString("ar-SA", { month: "long", year: "numeric" });

    const days = [];
    // Empty cells for days before the first of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
        days.push(null);
    }
    // Days of the month
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        days.push({
            day: d,
            value: data[dateStr] || 0,
            isToday: d === now.getDate(),
        });
    }

    const getIntensity = (value: number) => {
        if (value === 0) return "bg-secondary";
        if (value <= 3) return "bg-emerald-200 dark:bg-emerald-900";
        if (value <= 6) return "bg-emerald-400 dark:bg-emerald-700";
        if (value <= 10) return "bg-emerald-500 dark:bg-emerald-600";
        return "bg-emerald-600 dark:bg-emerald-500";
    };

    const weekDays = ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"];

    return (
        <div className={cn("glass-card rounded-2xl p-6", className)}>
            <h3 className="text-lg font-bold text-foreground mb-4">{monthName}</h3>

            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                    <div key={day} className="text-center text-[10px] text-muted-foreground font-medium py-1">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                    if (!day) {
                        return <div key={`empty-${index}`} className="aspect-square" />;
                    }
                    return (
                        <div
                            key={day.day}
                            className={cn(
                                "aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-200 hover:scale-110",
                                getIntensity(day.value),
                                day.isToday && "ring-2 ring-primary ring-offset-1 ring-offset-background",
                                day.value > 0
                                    ? "text-emerald-900 dark:text-emerald-100"
                                    : "text-muted-foreground"
                            )}
                        >
                            {day.day}
                        </div>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-2 mt-4">
                <span className="text-[10px] text-muted-foreground">أقل</span>
                <div className="flex gap-1">
                    {["bg-secondary", "bg-emerald-200 dark:bg-emerald-900", "bg-emerald-400 dark:bg-emerald-700", "bg-emerald-500 dark:bg-emerald-600", "bg-emerald-600 dark:bg-emerald-500"].map(
                        (cls, i) => (
                            <div key={i} className={cn("w-3 h-3 rounded-sm", cls)} />
                        )
                    )}
                </div>
                <span className="text-[10px] text-muted-foreground">أكثر</span>
            </div>
        </div>
    );
}
