"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn, formatArabicDate } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, Save, Trash2 } from "lucide-react";

export interface JournalEntry {
    id: string;
    date: string;
    content: string;
    type: "dream" | "emotion" | "spiritual" | "reaction" | "general";
    createdAt: string;
}

const typeLabels: Record<JournalEntry["type"], string> = {
    dream: "أحلام",
    emotion: "مشاعر",
    spiritual: "تجارب روحية",
    reaction: "ردود فعل",
    general: "ملاحظات عامة",
};

const typeColors: Record<JournalEntry["type"], string> = {
    dream: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    emotion: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    spiritual: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    reaction: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    general: "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300",
};

export function JournalEditor() {
    const [entries, setEntries] = useLocalStorage<JournalEntry[]>("ruqyah-journal", []);
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState("");
    const [selectedType, setSelectedType] = useState<JournalEntry["type"]>("general");

    const addEntry = () => {
        if (!content.trim()) return;
        const newEntry: JournalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString().split("T")[0],
            content: content.trim(),
            type: selectedType,
            createdAt: new Date().toISOString(),
        };
        setEntries((prev) => [newEntry, ...prev]);
        setContent("");
        setIsEditing(false);
    };

    const deleteEntry = (id: string) => {
        setEntries((prev) => prev.filter((e) => e.id !== id));
    };

    return (
        <div className="space-y-4">
            {/* Add new entry */}
            {isEditing ? (
                <div className="glass-card rounded-2xl p-6 animate-fade-in">
                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                        {(Object.keys(typeLabels) as JournalEntry["type"][]).map((type) => (
                            <button
                                key={type}
                                onClick={() => setSelectedType(type)}
                                className={cn(
                                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                                    selectedType === type
                                        ? typeColors[type]
                                        : "bg-muted text-muted-foreground hover:bg-secondary"
                                )}
                            >
                                {typeLabels[type]}
                            </button>
                        ))}
                    </div>
                    <Textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="اكتب ملاحظاتك هنا..."
                        className="min-h-[120px] resize-none rounded-xl mb-4 text-right"
                        dir="rtl"
                    />
                    <div className="flex items-center gap-2 justify-end">
                        <Button
                            variant="ghost"
                            onClick={() => {
                                setIsEditing(false);
                                setContent("");
                            }}
                            className="rounded-xl"
                        >
                            إلغاء
                        </Button>
                        <Button onClick={addEntry} className="rounded-xl gap-2" disabled={!content.trim()}>
                            <Save className="w-4 h-4" />
                            حفظ
                        </Button>
                    </div>
                </div>
            ) : (
                <Button
                    onClick={() => setIsEditing(true)}
                    className="w-full rounded-xl h-14 gap-2 text-base"
                    variant="outline"
                >
                    <Plus className="w-5 h-5" />
                    إضافة ملاحظة جديدة
                </Button>
            )}

            {/* Entries list */}
            <div className="space-y-3">
                {entries.map((entry, index) => (
                    <div
                        key={entry.id}
                        className="glass-card rounded-2xl p-5 animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-medium", typeColors[entry.type])}>
                                    {typeLabels[entry.type]}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {formatArabicDate(new Date(entry.createdAt))}
                                </span>
                                <button
                                    onClick={() => deleteEntry(entry.id)}
                                    className="p-1 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                            {entry.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
