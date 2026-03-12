"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import {
    Home,
    BookOpen,
    Calendar,
    PenLine,
    BarChart3,
    Moon,
    Sun,
    Menu,
    X,
    Shield,
    Library,
    Heart,
    HandHeart,
    Activity,
    Users,
    Sparkles,
    Clock,
    BookText,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/quran", label: "المصحف الشريف", icon: BookText },
    { href: "/methods", label: "طرق العلاج", icon: Zap },
    { href: "/library/surahs", label: "سور مختارة", icon: BookOpen },
    { href: "/wird", label: "الورد اليومي", icon: Sparkles },
    { href: "/library", label: "مكتبة الرقية", icon: Library },
    { href: "/adhkar", label: "الأذكار", icon: Shield },
    { href: "/duas", label: "أدعية الشفاء", icon: HandHeart },
    { href: "/schedule", label: "الجدول اليومي", icon: Clock },
    { href: "/lifestyle", label: "نمط الحياة", icon: Activity },
    { href: "/protection", label: "خطة الحماية", icon: Shield },
    { href: "/progress", label: "التقدم", icon: BarChart3 },
    { href: "/journal", label: "المذكرات", icon: PenLine },
    { href: "/channels", label: "القنوات الموثقة", icon: Users },
];

export function TopNav() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => setMounted(true), []);

    return (
        <>
            <nav className="sticky top-0 z-50 glass-card border-b border-border/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo - Right side for RTL */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-foreground">رقيتي</h1>
                                <p className="text-xs text-muted-foreground -mt-1">رفيق الشفاء</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.slice(0, 8).map((link) => {
                                const Icon = link.icon;
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-primary text-primary-foreground shadow-md"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            {mounted && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                    className="rounded-xl"
                                >
                                    {theme === "dark" ? (
                                        <Sun className="h-5 w-5 text-yellow-400" />
                                    ) : (
                                        <Moon className="h-5 w-5" />
                                    )}
                                </Button>
                            )}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden rounded-xl"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
                    <div className="fixed inset-y-0 right-0 w-72 glass-card shadow-2xl p-6 pt-20 animate-fade-in overflow-y-auto">
                        <div className="space-y-1">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-primary text-primary-foreground shadow-md"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export function MobileBottomNav() {
    const pathname = usePathname();

    const bottomLinks = [
        { href: "/", label: "الرئيسية", icon: Home },
        { href: "/wird", label: "الورد", icon: Sparkles },
        { href: "/library", label: "المكتبة", icon: Library },
        { href: "/journal", label: "المذكرات", icon: PenLine },
        { href: "/progress", label: "التقدم", icon: BarChart3 },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass-card border-t border-border/50">
            <div className="flex items-center justify-around h-16 px-2">
                {bottomLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[60px]",
                                isActive
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <div
                                className={cn(
                                    "p-1.5 rounded-lg transition-all duration-200",
                                    isActive && "bg-primary/10"
                                )}
                            >
                                <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-medium">{link.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
