"use client";

import { useLocalStorage } from "./use-local-storage";
import { useMemo } from "react";

interface ProgressData {
    [date: string]: {
        [category: string]: string[];
    };
}

export function useProgress() {
    const [progressData, setProgressData] = useLocalStorage<ProgressData>("ruqyah-progress", {});

    const today = new Date().toISOString().split("T")[0];

    const toggleItem = (category: string, itemId: string) => {
        setProgressData((prev) => {
            const todayData = prev[today] || {};
            const categoryItems = todayData[category] || [];
            const isCompleted = categoryItems.includes(itemId);

            return {
                ...prev,
                [today]: {
                    ...todayData,
                    [category]: isCompleted
                        ? categoryItems.filter((id) => id !== itemId)
                        : [...categoryItems, itemId],
                },
            };
        });
    };

    const isCompleted = (category: string, itemId: string): boolean => {
        const todayData = progressData[today] || {};
        const categoryItems = todayData[category] || [];
        return categoryItems.includes(itemId);
    };

    const getCategoryProgress = (category: string, totalItems: number): number => {
        const todayData = progressData[today] || {};
        const completed = (todayData[category] || []).length;
        return totalItems > 0 ? Math.round((completed / totalItems) * 100) : 0;
    };

    const getTotalCompletedToday = (): number => {
        const todayData = progressData[today] || {};
        return Object.values(todayData).reduce((sum, items) => sum + items.length, 0);
    };

    const getMonthlyStats = useMemo(() => {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        let daysWithActivity = 0;
        let totalCompleted = 0;

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const dayData = progressData[dateStr];
            if (dayData) {
                const dayTotal = Object.values(dayData).reduce((sum, items) => sum + items.length, 0);
                if (dayTotal > 0) {
                    daysWithActivity++;
                    totalCompleted += dayTotal;
                }
            }
        }

        return {
            daysWithActivity,
            daysInMonth,
            totalCompleted,
            adherencePercentage: Math.round((daysWithActivity / daysInMonth) * 100),
        };
    }, [progressData]);

    const getStreak = (): number => {
        let streak = 0;
        const date = new Date();

        while (true) {
            const dateStr = date.toISOString().split("T")[0];
            const dayData = progressData[dateStr];
            const dayTotal = dayData
                ? Object.values(dayData).reduce((sum, items) => sum + items.length, 0)
                : 0;

            if (dayTotal > 0) {
                streak++;
                date.setDate(date.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    };

    return {
        progressData,
        toggleItem,
        isCompleted,
        getCategoryProgress,
        getTotalCompletedToday,
        getMonthlyStats,
        getStreak,
        today,
    };
}
