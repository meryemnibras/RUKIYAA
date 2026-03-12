"use client";

import { useState } from "react";
import { Sparkles, Zap, ArrowLeft, Unlock, Clock, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { ruqyahMethods } from "@/data";
import { SearchBar } from "@/components/ui/search-bar";

export default function MethodsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredMethods = ruqyahMethods.filter(method =>
        method.title.includes(searchQuery) ||
        method.subtitle.includes(searchQuery) ||
        method.description.includes(searchQuery)
    );

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 pb-32 animate-fade-in">
            {/* Header Section */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <Sparkles className="w-4 h-4" />
                    <span>طرق ومجربات الرقية</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
                    أفضل طرق العلاج <span className="gradient-text">المجربة</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    مجموعة مختارة من أقوى برامج الرقية الشرعية لفك التعطيل وعلاج العين والحسد، مبنية على تجارب الناجحين وتوصيات المشايخ.
                </p>
            </div>

            {/* Search Section */}
            <div className="max-w-xl mx-auto mb-16">
                <SearchBar
                    placeholder="ابحث عن طريقة أو برنامج..."
                    onSearch={(query) => setSearchQuery(query)}
                />
            </div>

            {/* Methods Grid */}
            <div className="grid gap-8 md:grid-cols-2">
                {filteredMethods.length > 0 ? (
                    filteredMethods.map((method) => {
                        const Icon = method.icon === "zap" ? Zap : method.icon === "unlock" ? Unlock : BookOpen;
                        return (
                            <Link href={`/methods/${method.slug}`} key={method.id} className="group">
                                <GlassCard
                                    hover
                                    className="h-full p-8 border-primary/5 hover:border-primary/20 transition-all duration-500 relative overflow-hidden flex flex-col"
                                >
                                    {/* Decorative Background Gradient */}
                                    <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${method.color} opacity-[0.03] group-hover:opacity-[0.07] transition-opacity rounded-full blur-3xl`} />

                                    <div className="flex items-start justify-between mb-8">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                                            <Icon className="w-8 h-8" />
                                        </div>
                                        <div className="p-2 rounded-full bg-primary/5 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ArrowLeft className="w-5 h-5 -rotate-180" />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                            {method.title}
                                        </h2>
                                        <h3 className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">
                                            {method.subtitle}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed mb-8">
                                            {method.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-6 pt-6 border-t border-border/50">
                                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                            <Clock className="w-4 h-4 text-primary" />
                                            <span>مدة البرنامج: ٧ أيام</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                            <BookOpen className="w-4 h-4 text-primary" />
                                            <span>{method.steps?.length || 0} خطوات عملية</span>
                                        </div>
                                    </div>
                                </GlassCard>
                            </Link>
                        )
                    })
                ) : (
                    <div className="col-span-full py-20 text-center animate-fade-in">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                            <Search className="w-10 h-10 text-muted-foreground opacity-20" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">لا توجد نتائج بحث لمصطلح "{searchQuery}"</h3>
                        <p className="text-muted-foreground">جرب البحث بكلمات أخرى مثل "تحدي" أو "فك".</p>
                    </div>
                )}
            </div>

            {/* Bottom Tip */}
            <div className="mt-20 p-8 rounded-3xl bg-primary/5 border border-primary/10 text-center relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-primary font-bold mb-3 flex items-center justify-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        نصيحة للمداومة
                    </p>
                    <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        السر في نجاح هذه الطرق هو "اليقين التام بالشفاء" والمداومة دون انقطاع. ابدأ ببرنامج واحد والتزم به حتى النهاية لتشعر بالفرق بإذن الله.
                    </p>
                </div>
            </div>
        </div>
    );
}
