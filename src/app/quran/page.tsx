import { BookOpen, BookText } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

// The specific Surahs requested for the daily Wird
const quranWirdSurahs = [
    { id: 2, name: "سُورَةُ البَقَرَةِ", desc: "بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 36, name: "سُورَةُ يس", desc: "بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 56, name: "سُورَةُ الوَاقِعَةِ", desc: "بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 37, name: "سُورَةُ الصَّافَّاتِ", desc: "بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 67, name: "سُورَةُ المُلْكِ", desc: "مرة واحدة ليلاً بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 59, name: "سُورَةُ الحَشْرِ", desc: "3 مرات - بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
    { id: 48, name: "سُورَةُ الفَتْحِ", desc: "بنية الفتح والتيسير والمحبة وتحقيق الدعوات" },
];

export const metadata = {
    title: "الورد القرآني | رقية",
    description: "الورد القرآني اليومي للفتح والتيسير والفرج",
};

export default function QuranWirdPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in pb-24">
            {/* Header */}
            <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                    <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">الورد القرآني اليومي</h1>
                <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                    من الأوراد القرآنية العظيمة بنية الفتح والتيسير والفرج والرزق والقبول والمحبة وتحقيق الدعوات
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 mt-8">
                {quranWirdSurahs.map((surah) => (
                    <Link href={`/quran/${surah.id}`} key={surah.id}>
                        <GlassCard hover className="p-4 flex items-center gap-4 group cursor-pointer border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <BookText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold text-foreground font-amiri leading-normal">
                                    {surah.name}
                                </h2>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                    {surah.desc}
                                </p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-sm shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                {surah.id}
                            </div>
                        </GlassCard>
                    </Link>
                ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 text-center">
                <p className="text-sm font-medium text-foreground mb-2">ملاحظة هامة للمداومة:</p>
                <p className="text-sm text-muted-foreground">يفضل قراءة سورة الملك ليلاً، وتكرار سورة الحشر 3 مرات، والمداومة على باقي السور بيقين وتدبر تام وحسن ظن بالله للاستفادة الكاملة من الورد.</p>
            </div>
        </div>
    );
}
