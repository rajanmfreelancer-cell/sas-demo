"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Command } from "lucide-react";

export function PromptPanel() {
    const [isFocused, setIsFocused] = useState(false);
    const [prompt, setPrompt] = useState("");

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 flex justify-center pb-6"
        >
            <div
                className={`relative w-full rounded-2xl transition-all duration-500 p-[1px] ${isFocused ? "shadow-ai-hover scale-[1.01]" : ""
                    }`}
            >
                <div className={`absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-50 blur-md transition-opacity duration-500 ${isFocused ? "opacity-100" : "opacity-0"}`} />
                <div className={`absolute inset-0 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 rounded-2xl transition-opacity duration-500 ${isFocused ? "opacity-100" : "opacity-20"}`} />

                <div className="relative bg-surface backdrop-blur-3xl rounded-[15px] p-2 flex items-center gap-2">
                    <div className="pl-3 pr-2 hidden sm:flex items-center text-primary">
                        <Sparkles className="w-5 h-5" />
                    </div>

                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Ask AI to analyze the latest trends..."
                        className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/50 py-3 px-2 text-base font-medium"
                    />

                    <div className="hidden sm:flex items-center gap-2 px-3 border-r border-border/50 text-muted-foreground/50">
                        <span className="text-xs font-semibold flex items-center gap-1 bg-background px-2 py-1 rounded-md border border-border"><Command className="w-3 h-3" /> K</span>
                    </div>

                    <button className={`p-3 rounded-xl flex items-center justify-center transition-all duration-300 ${prompt.length > 0 ? "bg-primary text-background shadow-ai-glow" : "bg-background border border-border text-muted-foreground"}`}>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
