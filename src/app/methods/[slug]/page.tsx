"use client";

import { use } from "react";
import {
    Zap, Unlock, ArrowLeft, CheckCircle2, Clock,
    ShieldCheck, Sparkles, MessageCircle, Share2,
    ChevronLeft, Info
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { ruqyahMethods } from "@/data";
import { Button } from "@/components/ui/button";

export default function MethodDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const method = ruqyahMethods.find((m) => m.slug === slug);

    if (!method) {
        notFound();
    }

    const Icon = method.icon === "zap" ? Zap : method.icon === "unlock" ? Unlock : ShieldCheck;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-32 animate-fade-in">
            {/* Breadcrumbs & Navigation */}
            <div className="flex items-center justify-between mb-8">
                <Link
                    href="/methods"
                    className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                    <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    <span>العودة للطرق</span>
                </Link>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <Share2 className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Hero Section */}
            <header className="mb-12 text-center sm:text-right">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${method.color} flex items-center justify-center text-white shadow-2xl mb-8 mx-auto sm:mx-0 sm:mr-auto sm:ml-0`}>
                    <Icon className="w-10 h-10" />
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 font-amiri tracking-tight">
                    {method.title}
                </h1>
                <p className="text-xl text-primary font-medium mb-6">
                    {method.subtitle}
                </p>
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 text-muted-foreground leading-relaxed max-w-3xl">
                    <div className="flex items-start gap-4 text-sm md:text-base">
                        <Info className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                        <p>{method.description}</p>
                    </div>
                </div>
            </header>

            {/* Steps Section */}
            <div className="space-y-12">
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-foreground">الخطوات العملية</h2>
                        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-xs font-bold">
                            <Clock className="w-3.5 h-3.5" />
                            <span>تحدي يومي</span>
                        </div>
                    </div>

                    <div className="grid gap-6">
                        {method.steps.map((step, index) => (
                            <GlassCard
                                key={index}
                                className="group p-6 border-l-4 border-l-primary/40 hover:border-l-primary transition-all duration-300"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                                {step.title}
                                            </h3>
                                            {step.day && (
                                                <span className="text-xs font-medium text-muted-foreground px-2 py-0.5 bg-muted rounded-md border border-border/50">
                                                    {step.day}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-muted-foreground leading-normal">
                                            {step.content}
                                        </p>
                                    </div>
                                    <div className="p-2 rounded-full border border-border/50 opacity-20 group-hover:opacity-100 transition-opacity">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </section>

                {/* Rituals/Advice Section (If exists) */}
                {method.rituals && (
                    <section className="animate-in slide-in-from-bottom duration-700 delay-300">
                        <div className="flex items-center gap-2 mb-6 text-primary">
                            <Sparkles className="w-5 h-5" />
                            <h2 className="text-2xl font-bold text-foreground">نصائح تكميلية</h2>
                        </div>
                        <GlassCard className="p-8 bg-primary/5 border-primary/10 rounded-3xl">
                            <ul className="grid gap-4 sm:grid-cols-2">
                                {method.rituals.map((ritual, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 bg-primary rounded-full shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]" />
                                        <span className="text-sm md:text-base text-muted-foreground leading-relaxed">{ritual}</span>
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    </section>
                )}

                {/* Final Call to Action */}
                <div className="pt-12 text-center">
                    <p className="text-muted-foreground text-sm mb-6 flex items-center justify-center gap-2 italic">
                        اكتب في مذكراتك تقدمك اليومي لهذا التحدي
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link href="/journal">
                            <Button className="rounded-full px-8 py-6 h-auto text-lg hover:shadow-xl transition-all shadow-primary/20">
                                <MessageCircle className="w-5 h-5 ml-2" />
                                تسجيل اليوم الأول
                            </Button>
                        </Link>
                        <Button variant="outline" className="rounded-full px-8 py-6 h-auto text-lg group">
                            <Share2 className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                            مشاركة الطريقة
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
