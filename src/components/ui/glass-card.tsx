import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    gradient?: boolean;
    onClick?: () => void;
    style?: React.CSSProperties;
}

export function GlassCard({
    children,
    className,
    hover = true,
    gradient = false,
    onClick,
    style,
}: GlassCardProps) {
    return (
        <div
            onClick={onClick}
            style={style}
            className={cn(
                "rounded-2xl p-6 transition-all duration-300",
                gradient ? "gradient-card" : "glass-card",
                hover && "hover:shadow-lg hover:-translate-y-1 cursor-pointer",
                onClick && "cursor-pointer",
                className
            )}
        >
            {children}
        </div>
    );
}

interface CategoryCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    gradientClass?: string;
    onClick?: () => void;
}

export function CategoryCard({
    title,
    description,
    icon,
    gradientClass = "from-emerald-500 to-teal-600",
    onClick,
}: CategoryCardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "group relative rounded-2xl p-6 overflow-hidden cursor-pointer",
                "transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            )}
        >
            {/* Background gradient */}
            <div
                className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-90 transition-opacity group-hover:opacity-100",
                    gradientClass
                )}
            />
            {/* Decorative circles */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-white/10 rounded-full" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full" />

            <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{description}</p>
            </div>
        </div>
    );
}

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    subtitle?: string;
    trend?: "up" | "down" | "neutral";
}

export function StatsCard({ title, value, icon, subtitle }: StatsCardProps) {
    return (
        <div className="glass-card rounded-2xl p-5 transition-all duration-300 hover:shadow-md">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-muted-foreground mb-1">{title}</p>
                    <p className="text-2xl font-bold text-foreground">{value}</p>
                    {subtitle && (
                        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
                    )}
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {icon}
                </div>
            </div>
        </div>
    );
}

interface QuoteCardProps {
    quote: string;
    className?: string;
}

export function QuoteCard({ quote, className }: QuoteCardProps) {
    return (
        <div
            className={cn(
                "relative rounded-2xl gradient-primary p-8 text-center overflow-hidden",
                className
            )}
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative z-10">
                <div className="text-white/60 text-4xl mb-4">❝</div>
                <p className="text-white text-lg font-medium leading-loose verse-text">
                    {quote}
                </p>
                <div className="text-white/60 text-4xl mt-4">❞</div>
            </div>
        </div>
    );
}

interface EmptyStateProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 animate-float">
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
        </div>
    );
}

interface ChannelCardProps {
    name: string;
    description: string;
    specialty: string;
    verified: boolean;
    link: string;
}

export function ChannelCard({
    name,
    description,
    specialty,
    verified,
}: ChannelCardProps) {
    return (
        <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-white text-xl font-bold">{name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-foreground truncate">{name}</h3>
                        {verified && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary">
                                ✓ موثق
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {description}
                    </p>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-secondary text-secondary-foreground">
                        {specialty}
                    </span>
                </div>
            </div>
        </div>
    );
}
