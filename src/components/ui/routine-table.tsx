"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ScheduleItem {
    id: string;
    title: string;
    type: string;
}

interface RoutineTableProps {
    title: string;
    icon: React.ReactNode;
    items: ScheduleItem[];
    completedItems: string[];
    onToggle: (id: string) => void;
    className?: string;
}

export function RoutineTable({
    title,
    icon,
    items,
    completedItems,
    onToggle,
    className,
}: RoutineTableProps) {
    const completedCount = items.filter((item) =>
        completedItems.includes(item.id)
    ).length;
    const progress = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

    return (
        <div className={cn("glass-card rounded-2xl overflow-hidden", className)}>
            {/* Header */}
            <div className="gradient-primary p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                        {icon}
                    </div>
                    <div>
                        <h3 className="font-bold text-white">{title}</h3>
                        <p className="text-white/70 text-xs">
                            {completedCount} من {items.length} مكتمل
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">{progress}%</span>
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="divide-y divide-border/50">
                {items.map((item) => {
                    const isCompleted = completedItems.includes(item.id);
                    return (
                        <button
                            key={item.id}
                            onClick={() => onToggle(item.id)}
                            className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors text-right"
                        >
                            <div
                                className={cn(
                                    "w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-all",
                                    isCompleted
                                        ? "bg-primary border-primary"
                                        : "border-border"
                                )}
                            >
                                {isCompleted && (
                                    <Check className="w-3.5 h-3.5 text-primary-foreground" />
                                )}
                            </div>
                            <span
                                className={cn(
                                    "flex-1 text-sm font-medium transition-all",
                                    isCompleted
                                        ? "text-muted-foreground line-through"
                                        : "text-foreground"
                                )}
                            >
                                {item.title}
                            </span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-secondary text-secondary-foreground">
                                {item.type}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
