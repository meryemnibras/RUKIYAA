import {
    BookOpen,
    Shield,
    AlertTriangle,
    CheckCircle,
    Info,
    Heart,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const sections = [
    {
        title: "ما هي الرقية الشرعية؟",
        icon: <BookOpen className="w-6 h-6" />,
        content:
            "الرقية الشرعية هي العلاج بالقرآن الكريم والأدعية النبوية الثابتة عن رسول الله ﷺ. وهي من أعظم أسباب الشفاء بإذن الله تعالى، وقد ثبت أن النبي ﷺ كان يرقي نفسه وأصحابه.",
        color: "bg-emerald-100 dark:bg-emerald-900/30",
        iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
        title: "أنواع الرقية",
        icon: <Shield className="w-6 h-6" />,
        items: [
            {
                title: "الرقية بالقرآن الكريم",
                desc: "قراءة آيات القرآن الكريم كسورة الفاتحة وآية الكرسي والمعوذتين",
            },
            {
                title: "الرقية بالأدعية النبوية",
                desc: "الأدعية المأثورة عن النبي ﷺ في الاستشفاء والتحصين",
            },
            {
                title: "الرقية بالأذكار",
                desc: "أذكار الصباح والمساء والتحصينات اليومية",
            },
            {
                title: "الرقية على الماء والزيت",
                desc: "القراءة على الماء وزيت الزيتون للاستشفاء",
            },
        ],
        color: "bg-blue-100 dark:bg-blue-900/30",
        iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
        title: "الطريقة الصحيحة للرقية",
        icon: <CheckCircle className="w-6 h-6" />,
        items: [
            { title: "الطهارة", desc: "الوضوء قبل البدء بالرقية" },
            { title: "النية الصادقة", desc: "إخلاص النية لله تعالى" },
            { title: "التوكل على الله", desc: "اليقين بأن الشفاء من الله وحده" },
            { title: "الاستمرارية", desc: "المداومة على الرقية يومياً" },
            { title: "الدعاء", desc: "الإلحاح في الدعاء وطلب الشفاء من الله" },
        ],
        color: "bg-teal-100 dark:bg-teal-900/30",
        iconColor: "text-teal-600 dark:text-teal-400",
    },
    {
        title: "ضوابط ومحاذير",
        icon: <AlertTriangle className="w-6 h-6" />,
        items: [
            { title: "لا تذهب للسحرة والدجالين", desc: "حرام شرعاً ويزيد الأمر سوءاً" },
            { title: "لا تستخدم التمائم المحرمة", desc: "التمائم التي تحتوي على طلاسم محرمة" },
            { title: "لا تستعجل الشفاء", desc: "الشفاء بيد الله وله حكمة في التأخير" },
            { title: "استشر أهل العلم", desc: "في حال الشك ارجع لعلماء موثوقين" },
        ],
        color: "bg-amber-100 dark:bg-amber-900/30",
        iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
        title: "فوائد الرقية الشرعية",
        icon: <Heart className="w-6 h-6" />,
        items: [
            { title: "طمأنينة القلب", desc: "الرقية تجلب السكينة والراحة النفسية" },
            { title: "التقرب إلى الله", desc: "ذكر الله وتلاوة القرآن عبادة عظيمة" },
            { title: "الشفاء بإذن الله", desc: "سبب من أسباب الشفاء الروحي والجسدي" },
            { title: "الحماية", desc: "تحصين النفس من العين والحسد والسحر" },
        ],
        color: "bg-rose-100 dark:bg-rose-900/30",
        iconColor: "text-rose-600 dark:text-rose-400",
    },
];

export default function TypesPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Info className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">أنواع الرقية الشرعية</h1>
                <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                    تعرف على الرقية الشرعية وأنواعها وطريقتها الصحيحة وفق الكتاب والسنة
                </p>
            </div>

            {/* Sections */}
            <div className="space-y-6">
                {sections.map((section, index) => (
                    <GlassCard
                        key={index}
                        hover={false}
                        className="animate-fade-in"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            <div className={`w-12 h-12 rounded-xl ${section.color} flex items-center justify-center shrink-0 ${section.iconColor}`}>
                                {section.icon}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold text-foreground mb-2">
                                    {section.title}
                                </h2>
                                {section.content && (
                                    <p className="text-muted-foreground leading-relaxed">
                                        {section.content}
                                    </p>
                                )}
                            </div>
                        </div>
                        {section.items && (
                            <div className="grid gap-3 sm:grid-cols-2 mt-4">
                                {section.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="text-primary text-xs font-bold">{i + 1}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-foreground text-sm">{item.title}</h3>
                                            <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}
