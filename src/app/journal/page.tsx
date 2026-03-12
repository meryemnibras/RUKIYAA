"use client";

import { PenLine } from "lucide-react";
import { JournalEditor } from "@/components/ui/journal-editor";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { EmptyState } from "@/components/ui/glass-card";
import type { JournalEntry } from "@/components/ui/journal-editor";

export default function JournalPage() {
    const [entries] = useLocalStorage<JournalEntry[]>("ruqyah-journal", []);

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* Header */}
            <div className="text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <PenLine className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3">المذكرات الشخصية</h1>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    سجل ملاحظاتك اليومية وأحلامك ومشاعرك وتجاربك الروحية
                </p>
            </div>

            {/* Journal Editor */}
            <div className="animate-fade-in stagger-1">
                <JournalEditor />
            </div>

            {/* Empty state if no entries */}
            {entries.length === 0 && (
                <EmptyState
                    icon={<PenLine className="w-8 h-8" />}
                    title="ابدأ رحلة التوثيق"
                    description="سجل أحلامك ومشاعرك وتجاربك الروحية. التوثيق يساعدك على تتبع رحلة الشفاء."
                />
            )}
        </div>
    );
}
