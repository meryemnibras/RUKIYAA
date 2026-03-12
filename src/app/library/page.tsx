"use client";

import Link from "next/link";
import { useState } from "react";
import { Library, Shield, Eye, Heart, Sparkles, Droplets, Lock, EyeOff, HeartCrack, Baby, Users, Activity } from "lucide-react";
import { ruqyahCategories } from "@/data";
import { SearchBar } from "@/components/ui/search-bar";

const iconMap: Record<string, React.ReactNode> = {
    shield: <Shield className="w-6 h-6 text-white" />,
    droplets: <Droplets className="w-6 h-6 text-white" />,
    eye: <Eye className="w-6 h-6 text-white" />,
    heart: <Heart className="w-6 h-6 text-white" />,
    sparkles: <Sparkles className="w-6 h-6 text-white" />,
    lock: <Lock className="w-6 h-6 text-white" />,
    "eye-off": <EyeOff className="w-6 h-6 text-white" />,
    "heart-crack": <HeartCrack className="w-6 h-6 text-white" />,
    baby: <Baby className="w-6 h-6 text-white" />,
    users: <Users className="w-6 h-6 text-white" />,
    activity: <Activity className="w-6 h-6 text-white" />,
};

export default function LibraryPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCategories = ruqyahCategories.filter(cat =>
        cat.title.includes(searchQuery) || cat.description.includes(searchQuery)
    );

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 pb-32 space-y-12">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20 scale-in">
                    <Library className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight">مكتبة الرقية</h1>
                <p className="text-muted-foreground max-w-lg mx-auto text-lg">
                    اختر فئة العلاج المناسبة لحالتك من بين تخصصات الرقية المختلفة
                </p>
            </div>

            {/* Search Section */}
            <div className="max-w-2xl mx-auto animate-fade-in delay-100">
                <SearchBar
                    placeholder="ابحث عن علاج (عين، سحر، مس...)"
                    onSearch={(query) => setSearchQuery(query)}
                />
            </div>

            {/* Category Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCategories.length > 0 ? (
                    filteredCategories.map((category, index) => (
                        <Link key={category.id} href={`/library/${category.slug}`} className="block h-full">
                            <div
                                className="group relative rounded-3xl p-8 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 h-full border border-transparent hover:border-white/20 animate-fade-in"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                {/* Decorative circles */}
                                <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/5 rounded-full blur-3xl" />

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-lg">
                                        {iconMap[category.icon] || <Shield className="w-8 h-8 text-white" />}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-x-1 transition-transform">{category.title}</h3>
                                    <p className="text-white/90 text-sm leading-relaxed mb-6 flex-1">{category.description}</p>
                                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-white/70 text-sm font-medium">
                                        <span>عرض التفاصيل</span>
                                        <span className="group-hover:translate-x-1 transition-transform">←</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center animate-fade-in">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                            <Library className="w-10 h-10 text-muted-foreground opacity-20" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">لا توجد نتائج بحث لمصطلح "{searchQuery}"</h3>
                        <p className="text-muted-foreground">جرب البحث بكلمات أخرى مثل "عين" أو "سحر" أو "حماية".</p>
                    </div>
                )}
            </div>
        </div>
    );
}
