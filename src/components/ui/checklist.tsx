"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ChecklistItem {
    id: string;
    title: string;
    count?: string;
    description?: string;
}

interface ChecklistProps {
    items: ChecklistItem[];
    completedItems: string[];
    onToggle: (id: string) => void;
    className?: string;
}

export function Checklist({
    items,
    completedItems,
    onToggle,
    className,
}: ChecklistProps) {
    return (
        <div className={cn("space-y-2", className)}>
            {items.map((item, index) => {
                const isCompleted = completedItems.includes(item.id);
                return (
                    <button
                        key={item.id}
                        onClick={() => onToggle(item.id)}
                        className={cn(
                            "w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 text-right",
                            "animate-fade-in",
                            isCompleted
                                ? "glass-card bg-primary/5 dark:bg-primary/10"
                                : "glass-card hover:shadow-md"
                        )}
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        {/* Checkbox */}
                        <div
                            className={cn(
                                "w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all duration-300",
                                isCompleted
                                    ? "bg-primary border-primary"
                                    : "border-border hover:border-primary/50"
                            )}
                        >
                            {isCompleted && (
                                <Check className="w-4 h-4 text-primary-foreground animate-checkmark" />
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h4
                                className={cn(
                                    "font-medium transition-all duration-300",
                                    isCompleted
                                        ? "text-muted-foreground line-through"
                                        : "text-foreground"
                                )}
                            >
                                {item.title}
                            </h4>
                            {item.description && (
                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                    {item.description}
                                </p>
                            )}
                        </div>

                        {/* Count badge */}
                        {item.count && (
                            <span
                                className={cn(
                                    "px-2.5 py-1 rounded-lg text-xs font-medium shrink-0",
                                    isCompleted
                                        ? "bg-primary/10 text-primary"
                                        : "bg-secondary text-secondary-foreground"
                                )}
                            >
                                {item.count}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
