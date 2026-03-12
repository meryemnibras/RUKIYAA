"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
    value: number;
    max?: number;
    label?: string;
    showPercentage?: boolean;
    size?: "sm" | "md" | "lg";
    className?: string;
    animated?: boolean;
}

export function ProgressBar({
    value,
    max = 100,
    label,
    showPercentage = true,
    size = "md",
    className,
    animated = true,
}: ProgressBarProps) {
    const percentage = Math.min(Math.round((value / max) * 100), 100);

    const heights = {
        sm: "h-2",
        md: "h-3",
        lg: "h-4",
    };

    return (
        <div className={cn("w-full", className)}>
            {(label || showPercentage) && (
                <div className="flex items-center justify-between mb-2">
                    {label && (
                        <span className="text-sm font-medium text-foreground">{label}</span>
                    )}
                    {showPercentage && (
                        <span className="text-sm font-bold text-primary">
                            {percentage}%
                        </span>
                    )}
                </div>
            )}
            <div
                className={cn(
                    "w-full rounded-full bg-secondary overflow-hidden",
                    heights[size]
                )}
            >
                <div
                    className={cn(
                        "h-full rounded-full gradient-primary transition-all duration-500 ease-out",
                        animated && "animate-progress-fill"
                    )}
                    style={
                        {
                            width: `${percentage}%`,
                            "--progress-width": `${percentage}%`,
                        } as React.CSSProperties
                    }
                />
            </div>
        </div>
    );
}

interface CircularProgressProps {
    value: number;
    max?: number;
    size?: number;
    strokeWidth?: number;
    className?: string;
    children?: React.ReactNode;
}

export function CircularProgress({
    value,
    max = 100,
    size = 80,
    strokeWidth = 6,
    className,
    children,
}: CircularProgressProps) {
    const percentage = Math.min((value / max) * 100, 100);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className={cn("relative inline-flex items-center justify-center", className)}>
            <svg width={size} height={size} className="-rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    className="text-secondary"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="url(#progress-gradient)"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="transition-all duration-1000 ease-out"
                />
                <defs>
                    <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0F766E" />
                        <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                {children || (
                    <span className="text-sm font-bold text-foreground">
                        {Math.round(percentage)}%
                    </span>
                )}
            </div>
        </div>
    );
}
