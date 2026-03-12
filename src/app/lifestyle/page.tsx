import { Heart, Apple, Dumbbell, Shield } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { lifestyleData } from "@/data";

const iconMap: Record<string, React.ReactNode> = {
    diet: <Apple className="w-8 h-8 text-white" />,
    exercise: <Dumbbell className="w-8 h-8 text-white" />,
    protection: <Shield className="w-8 h-8 text-white" />,
};

const colorMap: Record<string, string> = {
    diet: "from-orange-500 to-red-500",
    exercise: "from-blue-500 to-cyan-500",
    protection: "from-emerald-500 to-teal-500",
};

export default function LifestylePage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">نمط الحياة الصحي</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    ممارسات صحية تدعم رحلة الشفاء بإذن الله
                </p>
            </div>

            {/* Sections */}
            {Object.entries(lifestyleData).map(([key, section], sectionIndex) => (
                <div key={key} className="animate-fade-in" style={{ animationDelay: `${sectionIndex * 0.15}s` }}>
                    {/* Section Header Card */}
                    <div className={`rounded-2xl bg-gradient-to-br ${colorMap[key]} p-6 mb-4 relative overflow-hidden`}>
                        <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/10 rounded-full" />
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full" />
                        <div className="relative z-10 flex items-center gap-4">
                            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                                {iconMap[key]}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">{section.title}</h2>
                                <p className="text-white/80 text-sm">{section.description}</p>
                            </div>
                        </div>
                    </div>

                    {/* Items grid */}
                    <div className="grid gap-3 sm:grid-cols-2">
                        {section.items.map((item, i) => (
                            <GlassCard key={item.id} hover={true} className="p-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="text-primary text-sm font-bold">{i + 1}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-foreground text-sm">{item.title}</h3>
                                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
