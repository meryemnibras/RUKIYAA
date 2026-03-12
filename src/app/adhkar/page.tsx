"use client";

import { Shield, Sun, Moon, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checklist } from "@/components/ui/checklist";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useProgress } from "@/hooks/use-progress";
import { morningAdhkar, eveningAdhkar, protectionAdhkar, ruqyahRemembrances } from "@/data";

export default function AdhkarPage() {
    const { isCompleted, toggleItem, getCategoryProgress } = useProgress();

    const morningCompleted = morningAdhkar
        .filter((item) => isCompleted("morning-adhkar", item.id))
        .map((item) => item.id);
    const eveningCompleted = eveningAdhkar
        .filter((item) => isCompleted("evening-adhkar", item.id))
        .map((item) => item.id);
    const protectionCompleted = protectionAdhkar
        .filter((item) => isCompleted("protection-adhkar", item.id))
        .map((item) => item.id);

    const morningProgress = getCategoryProgress("morning-adhkar", morningAdhkar.length);
    const eveningProgress = getCategoryProgress("evening-adhkar", eveningAdhkar.length);
    const protectionProgress = getCategoryProgress("protection-adhkar", protectionAdhkar.length);

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">الأذكار الشخصية</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    حافظ على أذكارك اليومية للتحصين والحماية
                </p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="morning" className="animate-fade-in stagger-1" dir="rtl">
                <TabsList className="grid w-full grid-cols-4 rounded-xl h-12">
                    <TabsTrigger value="morning" className="gap-2 rounded-lg">
                        <Sun className="w-4 h-4" />
                        <span className="hidden sm:inline">الصباح</span>
                    </TabsTrigger>
                    <TabsTrigger value="evening" className="gap-2 rounded-lg">
                        <Moon className="w-4 h-4" />
                        <span className="hidden sm:inline">المساء</span>
                    </TabsTrigger>
                    <TabsTrigger value="protection" className="gap-2 rounded-lg">
                        <Sparkles className="w-4 h-4" />
                        <span className="hidden sm:inline">الحماية</span>
                    </TabsTrigger>
                    <TabsTrigger value="ruqyah" className="gap-2 rounded-lg">
                        <Shield className="w-4 h-4" />
                        <span className="hidden sm:inline">الرقية</span>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="morning" className="mt-4 space-y-4">
                    <div className="glass-card rounded-2xl p-4">
                        <ProgressBar
                            value={morningProgress}
                            label="أذكار الصباح"
                            size="md"
                        />
                    </div>
                    <Checklist
                        items={morningAdhkar}
                        completedItems={morningCompleted}
                        onToggle={(id) => toggleItem("morning-adhkar", id)}
                    />
                </TabsContent>

                <TabsContent value="evening" className="mt-4 space-y-4">
                    <div className="glass-card rounded-2xl p-4">
                        <ProgressBar
                            value={eveningProgress}
                            label="أذكار المساء"
                            size="md"
                        />
                    </div>
                    <Checklist
                        items={eveningAdhkar}
                        completedItems={eveningCompleted}
                        onToggle={(id) => toggleItem("evening-adhkar", id)}
                    />
                </TabsContent>

                <TabsContent value="protection" className="mt-4 space-y-4">
                    <div className="glass-card rounded-2xl p-4">
                        <ProgressBar
                            value={protectionProgress}
                            label="أذكار الحماية"
                            size="md"
                        />
                    </div>
                    <Checklist
                        items={protectionAdhkar}
                        completedItems={protectionCompleted}
                        onToggle={(id) => toggleItem("protection-adhkar", id)}
                    />
                </TabsContent>

                <TabsContent value="ruqyah" className="mt-4 space-y-4">
                    <div className="glass-card rounded-2xl p-6">
                        <h2 className="font-bold text-foreground mb-2">أذكار الرقية المكررة</h2>
                        <p className="text-sm text-muted-foreground">
                            أذكار قوية تُكرر يومياً لزيادة التحصين وإضعاف العوارض
                        </p>
                    </div>

                    {ruqyahRemembrances.map((section) => (
                        <div key={section.id} className="space-y-4">
                            <h3 className="font-bold text-primary flex items-center gap-2 px-2">
                                <Shield className="w-4 h-4" />
                                {section.title}
                            </h3>
                            <div className="grid gap-3">
                                {section.items.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="glass-card rounded-xl p-4 hover:shadow-lg transition-all border-r-4 border-r-primary"
                                    >
                                        <p className="text-lg font-medium text-foreground leading-relaxed">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </TabsContent>
            </Tabs>
        </div>
    );
}
