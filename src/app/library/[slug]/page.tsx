import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, AlertTriangle, CheckCircle } from "lucide-react";
import { ruqyahCategories } from "@/data";
import { GlassCard } from "@/components/ui/glass-card";

// Generate static params for all categories
export async function generateStaticParams() {
    return ruqyahCategories.map((category) => ({
        slug: category.slug,
    }));
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function CategoryDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const category = ruqyahCategories.find((c) => c.slug === slug);

    if (!category) {
        notFound();
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Back link */}
            <Link
                href="/library"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowRight className="w-4 h-4" />
                <span className="text-sm">العودة إلى المكتبة</span>
            </Link>

            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-4`}>
                    <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">{category.title}</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">{category.description}</p>
            </div>

            {/* Detailed Content or Placeholder */}
            {category.symptoms || category.treatments ? (
                <div className="space-y-6">
                    {category.symptoms && category.symptoms.length > 0 && (
                        <GlassCard hover={false} className="animate-fade-in">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                                    <AlertTriangle className="w-5 h-5 text-destructive" />
                                </div>
                                <h2 className="text-xl font-bold text-foreground">الأعراض والعلامات</h2>
                            </div>
                            <ul className="space-y-3">
                                {category.symptoms.map((symptom, idx) => (
                                    <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20">
                                        <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="text-destructive text-xs font-bold">{idx + 1}</span>
                                        </div>
                                        <span className="text-sm text-foreground leading-relaxed">{symptom}</span>
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    )}

                    {category.treatments && category.treatments.length > 0 && (
                        <GlassCard hover={false} className="animate-fade-in stagger-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <CheckCircle className="w-5 h-5 text-primary" />
                                </div>
                                <h2 className="text-xl font-bold text-foreground">طرق ومراحل العلاج</h2>
                            </div>
                            <ul className="space-y-3">
                                {category.treatments.map((treatment, idx) => (
                                    <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="text-primary text-xs font-bold">{idx + 1}</span>
                                        </div>
                                        <span className="text-sm text-foreground leading-relaxed">{treatment}</span>
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    )}
                </div>
            ) : (
                <>
                    {/* Placeholder content for old entries */}
                    <GlassCard hover={false} className="animate-fade-in stagger-1">
                        <div className="text-center py-8">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-float">
                                <BookOpen className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">
                                المحتوى قيد الإعداد
                            </h3>
                            <p className="text-muted-foreground text-sm max-w-md mx-auto">
                                سيتم إضافة محتوى {category.title} قريباً بإذن الله.
                                يشمل الآيات والأدعية والإرشادات الخاصة بهذا العلاج.
                            </p>
                        </div>
                    </GlassCard>

                    {/* Sections placeholder */}
                    <div className="space-y-4">
                        {["الآيات القرآنية", "الأدعية النبوية", "طريقة العلاج", "إرشادات مهمة"].map(
                            (title, i) => (
                                <GlassCard key={i} hover={false} className="animate-fade-in" >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                            <span className="text-primary text-sm font-bold">{i + 1}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-foreground">{title}</h3>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                سيتم إضافة المحتوى قريباً
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            )
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
