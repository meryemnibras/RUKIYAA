"use client";

import { Sparkles, ScrollText } from "lucide-react";
import { Checklist } from "@/components/ui/checklist";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProgress } from "@/hooks/use-progress";
import { dailyWird, quranicWirdForJinn } from "@/data";

export default function WirdPage() {
    const { isCompleted, toggleItem, getCategoryProgress } = useProgress();

    const completedItems = dailyWird
        .filter((item) => isCompleted("wird", item.id))
        .map((item) => item.id);

    const progress = getCategoryProgress("wird", dailyWird.length);

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">الورد اليومي</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    اقرأ ورد الرقية اليومي واحتفظ بتقدمك
                </p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="daily" className="animate-fade-in stagger-1" dir="rtl">
                <TabsList className="grid w-full grid-cols-2 rounded-xl h-12 mb-6">
                    <TabsTrigger value="daily" className="gap-2 rounded-lg">
                        <Sparkles className="w-4 h-4" />
                        <span>الورد اليومي</span>
                    </TabsTrigger>
                    <TabsTrigger value="special" className="gap-2 rounded-lg">
                        <ScrollText className="w-4 h-4" />
                        <span>أوراد خاصة</span>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="daily" className="space-y-6">
                    {/* Progress Card */}
                    <div className="glass-card rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-bold text-foreground">التقدم اليومي</h2>
                            <span className="text-sm text-muted-foreground">
                                {completedItems.length} من {dailyWird.length}
                            </span>
                        </div>
                        <ProgressBar value={progress} showPercentage size="lg" />
                        {progress === 100 && (
                            <div className="mt-4 p-3 rounded-xl bg-primary/10 text-center">
                                <p className="text-primary font-medium text-sm">
                                    ✨ ما شاء الله! أكملت الورد اليومي
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Wird Checklist */}
                    <Checklist
                        items={dailyWird}
                        completedItems={completedItems}
                        onToggle={(id) => toggleItem("wird", id)}
                    />
                </TabsContent>

                <TabsContent value="special" className="space-y-6">
                    <div className="glass-card rounded-2xl p-6">
                        <h2 className="font-bold text-foreground mb-2">أوراد قرآنية تخصصية</h2>
                        <p className="text-sm text-muted-foreground">
                            برامج قرآنية مكثفة لحالات محددة (قهر الجن، فك السحر، الحسد)
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {quranicWirdForJinn.map((item) => (
                            <div key={item.id} className="glass-card rounded-xl p-4 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <ScrollText className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
