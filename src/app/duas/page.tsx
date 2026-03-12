"use client";

import { HandHeart, Quote } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { healingDuas } from "@/data";

export default function DuasPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl mx-auto mb-4 bg-rose-500/10 flex items-center justify-center">
                    <HandHeart className="w-8 h-8 text-rose-500" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">أدعية الشفاء العاجل</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    مجموعة من الأدعية النبوية المأثورة للشفاء من كل داء والكرب والهم بإذن الله
                </p>
            </div>

            <div className="grid gap-4 mt-8">
                {healingDuas.map((dua, index) => (
                    <GlassCard
                        key={dua.id}
                        hover={false}
                        className="animate-fade-in p-6 relative overflow-hidden"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        {/* Background design */}
                        <Quote className="absolute -top-4 -left-4 w-24 h-24 text-primary/5 -rotate-12" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-lg text-foreground bg-primary/10 text-primary px-3 py-1 rounded-lg">
                                    {dua.title}
                                </h3>
                                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                                    {dua.count}
                                </span>
                            </div>

                            <div className="text-center bg-background/50 dark:bg-black/20 p-6 rounded-xl border border-border/50">
                                <p className="verse-text font-medium text-foreground">
                                    {dua.description}
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}
