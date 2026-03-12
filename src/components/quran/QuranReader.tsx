"use client";

import { useState, useEffect } from "react";
import {
    ZoomIn, ZoomOut, Type, Moon, Sun,
    Maximize2, Minimize2, Copy, Check,
    ArrowRight, ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SurahData } from "@/lib/quran";

interface QuranReaderProps {
    surah: SurahData;
    surahId: number;
}

const englishToArabicNums = (num: number) => {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, (d) => arabicNumbers[parseInt(d)]);
};

export function QuranReader({ surah, surahId }: QuranReaderProps) {
    const [fontSize, setFontSize] = useState(32);
    const [copied, setCopied] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);

    // Load saved preference
    useEffect(() => {
        const saved = localStorage.getItem("rukiyaa-quran-font-size");
        if (saved) setFontSize(parseInt(saved));
    }, []);

    const changeFontSize = (delta: number) => {
        const newSize = Math.min(Math.max(fontSize + delta, 20), 56);
        setFontSize(newSize);
        localStorage.setItem("rukiyaa-quran-font-size", newSize.toString());
    };

    const copySurah = () => {
        const text = surah.ayahs.map(a => a.text).join(" ");
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className={cn(
            "transition-all duration-500",
            isFullScreen ? "fixed inset-0 z-[100] bg-background p-4 overflow-y-auto" : "relative"
        )}>
            {/* Toolbar */}
            <div className="sticky top-4 z-20 mb-8 flex flex-wrap items-center justify-between gap-4 p-3 bg-background/80 backdrop-blur-xl border border-primary/10 rounded-2xl shadow-xl">
                <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => changeFontSize(-4)}
                        className="h-9 w-9 rounded-lg"
                        title="تبسيط الخط"
                    >
                        <ZoomOut className="w-4 h-4" />
                    </Button>
                    <div className="px-2 flex flex-col items-center min-w-[40px]">
                        <Type className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-[10px] font-bold">{fontSize}</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => changeFontSize(4)}
                        className="h-9 w-9 rounded-lg"
                        title="تكبير الخط"
                    >
                        <ZoomIn className="w-4 h-4" />
                    </Button>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={copySurah}
                        className="rounded-xl gap-2 hidden sm:flex"
                    >
                        {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? "تم النسخ" : "نسخ السورة"}</span>
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsFullScreen(!isFullScreen)}
                        className="h-10 w-10 rounded-xl"
                    >
                        {isFullScreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                    </Button>
                </div>
            </div>

            {/* Bismillah Header (unless it's Surah At-Tawbah - ID 9) */}
            {surahId !== 9 && surahId !== 1 && (
                <div className="text-center mb-10 mt-6 font-amiri text-2xl md:text-4xl font-bold text-primary py-10 bg-primary/5 rounded-[40px] border border-primary/10 shadow-inner">
                    بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </div>
            )}

            {/* Main Text Content */}
            <div className={cn(
                "bg-background/40 backdrop-blur-sm rounded-[40px] p-8 md:p-14 shadow-2xl border border-primary/5 mb-12 min-h-[500px] transition-all duration-300",
                isFullScreen ? "max-w-4xl mx-auto" : ""
            )}>
                <div
                    className="text-right leading-[3.2] font-amiri text-foreground font-medium"
                    dir="rtl"
                    style={{
                        fontSize: `${fontSize}px`,
                        wordSpacing: "0.15em"
                    }}
                >
                    {surah.ayahs.map((ayah, i) => {
                        let text = ayah.text;
                        if (i === 0 && surahId !== 1 && surahId !== 9) {
                            text = text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
                            text = text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', '');
                        }

                        return (
                            <span key={ayah.number} className="inline group/ayah relative">
                                <span className={cn(
                                    "transition-colors duration-300 hover:text-primary cursor-default",
                                    ayah.sajda ? "text-emerald-600 dark:text-emerald-400 font-bold underline decoration-dotted underline-offset-8" : ""
                                )}>
                                    {text}
                                </span>
                                <span className="inline-flex items-center justify-center mx-3 select-none">
                                    <span className="relative flex items-center justify-center w-12 h-12">
                                        {/* Decorative Ayah End Frame */}
                                        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-primary/30 group-hover/ayah:text-primary/60 transition-colors">
                                            <path d="M50 5 L95 50 L50 95 L5 50 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                                            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                                        </svg>
                                        <span className="text-primary font-bold z-10" style={{ fontSize: '0.55em' }}>
                                            {englishToArabicNums(ayah.numberInSurah)}
                                        </span>
                                    </span>
                                </span>
                            </span>
                        );
                    })}
                </div>
            </div>

            {/* Mobile Actions (Sticky Bottom) */}
            <div className="fixed bottom-24 left-4 right-4 flex justify-center sm:hidden z-30 pointer-events-none">
                <div className="bg-primary text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 pointer-events-auto backdrop-blur-md">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/20" onClick={() => changeFontSize(-2)}>
                        <ZoomOut className="w-5 h-5" />
                    </Button>
                    <div className="w-px h-6 bg-white/20" />
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/20" onClick={() => changeFontSize(2)}>
                        <ZoomIn className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
