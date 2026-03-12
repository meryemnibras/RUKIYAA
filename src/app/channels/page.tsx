import { Users } from "lucide-react";
import { ChannelCard } from "@/components/ui/glass-card";
import { verifiedChannels } from "@/data";

export default function ChannelsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">القنوات الموثقة</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    قائمة بالقنوات والعلماء الموثوقين في مجال الرقية الشرعية
                </p>
            </div>

            {/* Important Note */}
            <div className="glass-card rounded-2xl p-4 border-r-4 border-primary animate-fade-in stagger-1">
                <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-foreground">ملاحظة مهمة:</span> تأكد
                    دائماً من الرجوع إلى أهل العلم الموثوقين في مسائل الرقية الشرعية.
                    واحذر من الدجالين والمشعوذين.
                </p>
            </div>

            {/* Channels Grid */}
            <div className="grid gap-4 sm:grid-cols-2 animate-fade-in stagger-2">
                {verifiedChannels.map((channel, index) => (
                    <div key={channel.id} style={{ animationDelay: `${index * 0.1}s` }}>
                        <ChannelCard
                            name={channel.name}
                            description={channel.description}
                            specialty={channel.specialty}
                            verified={channel.verified}
                            link={channel.link}
                        />
                    </div>
                ))}
            </div>

            {/* Placeholder for more channels */}
            <div className="text-center py-8 animate-fade-in stagger-3">
                <p className="text-muted-foreground text-sm">
                    سيتم إضافة المزيد من القنوات الموثقة قريباً بإذن الله
                </p>
            </div>
        </div>
    );
}
