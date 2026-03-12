import { BookOpen, ScrollText } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { selectedSurahs } from "@/data";

export const metadata = {
    title: "سور مختارة | رقية",
    description: "سور قرآنية كاملة ينصح بقرائتها في الرقية الشرعية لفك السحر والعين والحسد.",
};

export default function SelectedSurahsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in pb-24">
            {/* Header */}
            <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
                    <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">سور مختارة</h1>
                <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                    سور قرآنية كاملة بالرسم العثماني يكثر ذكرها في برامج الرقية الشرعية، ينصح بقرائتها للشفاء بإذن الله
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 mt-8">
                {selectedSurahs.map((surah, index) => (
                    <Link href={`/quran/${surah.id}`} key={surah.id}>
                        <GlassCard hover className="p-4 flex items-center gap-4 group cursor-pointer border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 relative overflow-hidden">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -translate-y-16 translate-x-16 group-hover:bg-indigo-500/10 transition-colors" />

                            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 relative z-10">
                                <ScrollText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div className="flex-1 relative z-10">
                                <h2 className="text-xl font-bold text-foreground font-amiri leading-normal">
                                    {surah.name}
                                </h2>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                    {surah.desc}
                                </p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors relative z-10">
                                {surah.id}
                            </div>
                        </GlassCard>
                    </Link>
                ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 text-center">
                <p className="text-sm text-muted-foreground">
                    هذه السور تُعرض من خلال المصحف الخاص بالتطبيق المتصل بمصادر دقيقة للخط العثماني (مجمع الملك فهد لطباعة المصحف الشريف) لضمان صحة التشكيل والقرائة.
                </p>
            </div>
        </div>
    );
}
