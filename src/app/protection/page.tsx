import { Shield, Check } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { protectionPlan } from "@/data";

export default function ProtectionPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">خطة الحماية بعد الشفاء</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    برنامج متكامل للحفاظ على صحتك الروحية بعد الشفاء بإذن الله
                </p>
            </div>

            {/* Protection Plan Cards */}
            <div className="space-y-6">
                {protectionPlan.map((plan, index) => (
                    <GlassCard
                        key={plan.id}
                        hover={false}
                        className="animate-fade-in"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 text-white font-bold text-lg">
                                {index + 1}
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground">{plan.title}</h2>
                                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                            </div>
                        </div>

                        <div className="space-y-2 mr-16">
                            {plan.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20"
                                >
                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-primary" />
                                    </div>
                                    <span className="text-sm text-foreground">{item}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Motivational Card */}
            <div className="gradient-primary rounded-2xl p-8 text-center relative overflow-hidden animate-fade-in">
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-white/5 rounded-full" />
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full" />
                <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-2">
                        الاستمرارية هي مفتاح الحماية
                    </h3>
                    <p className="text-white/80 text-sm max-w-md mx-auto">
                        حافظ على أذكارك وعباداتك يومياً ولا تتهاون بعد الشفاء.
                        فإن الحماية الروحية تتطلب مداومة واستمرار.
                    </p>
                </div>
            </div>
        </div>
    );
}
