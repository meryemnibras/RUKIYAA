import { getSurah } from "@/lib/quran";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuranReader } from "@/components/quran/QuranReader";

// Generate static params for all 114 Surahs for instant loading
export async function generateStaticParams() {
    return Array.from({ length: 114 }, (_, i) => ({
        id: (i + 1).toString(),
    }));
}

export default async function SurahPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const surahId = parseInt(params.id);

    // Validate ID
    if (isNaN(surahId) || surahId < 1 || surahId > 114) {
        notFound();
    }

    const surah = await getSurah(surahId);

    if (!surah) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <BookOpen className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                <h1 className="text-2xl font-bold mb-2">عذرًا، لم نتمكن من جلب السورة</h1>
                <p className="text-muted-foreground mb-6">يرجى التأكد من اتصالك بالإنترنت والمحاولة لاحقاً.</p>
                <Link href="/quran" className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
                    العودة للورد القرآني
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-32 animate-fade-in relative">
            {/* Nav Header */}
            <div className="flex items-center justify-between mb-8 sticky top-4 z-10 bg-background/80 backdrop-blur-md p-4 rounded-2xl border border-primary/10 shadow-sm sm:relative sm:top-0">
                <Link
                    href="/quran"
                    className="p-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl transition-colors duration-200 flex items-center gap-2 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium hidden sm:inline">العودة</span>
                </Link>

                <div className="text-center flex-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground font-amiri tracking-wider">
                        {surah.name}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1 font-medium italic">
                        {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • {surah.numberOfAyahs} آيات
                    </p>
                </div>
            </div>

            {/* Premium Client Reader */}
            <QuranReader surah={surah} surahId={surahId} />

            {/* Bottom Nav Hint */}
            <div className="fixed bottom-6 left-0 right-0 flex justify-center z-20 pointer-events-none fade-in">
                <div className="bg-foreground/90 text-background px-6 py-2 rounded-full font-medium text-sm shadow-xl backdrop-blur-sm shadow-foreground/20 flex items-center gap-2 pointer-events-auto">
                    <BookOpen className="w-4 h-4" />
                    تقبل الله طاعتك
                </div>
            </div>
        </div>
    );
}
