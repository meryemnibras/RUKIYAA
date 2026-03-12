"use client";

import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
    placeholder?: string;
    onSearch: (query: string) => void;
    className?: string;
}

export function SearchBar({ placeholder = "بحث...", onSearch, className }: SearchBarProps) {
    const [query, setQuery] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(query);
        }, 300);
        return () => clearTimeout(timer);
    }, [query, onSearch]);

    return (
        <div className={`relative group ${className}`}>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search className="w-5 h-5" />
            </div>
            <Input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pr-11 pl-10 h-14 bg-background/50 backdrop-blur-sm border-primary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-lg"
            />
            {query && (
                <div className="absolute inset-y-0 left-2 flex items-center">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuery("")}
                        className="h-9 w-9 rounded-xl hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                </div>
            )}

            {/* Desktop Decoration */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-500 rounded-2xl opacity-0 group-focus-within:opacity-5 blur-sm transition-opacity -z-10" />
        </div>
    );
}
