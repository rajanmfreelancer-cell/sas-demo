"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function AiInsightBar() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-full rounded-2xl p-[1px] overflow-hidden group hover:scale-[1.005] transition-transform duration-300"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-xl opacity-50 transition-opacity duration-500 group-hover:opacity-75" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-border to-transparent" />
            <div className="relative bg-surface/80 backdrop-blur-xl border border-border/60 rounded-2xl p-5 flex items-start sm:items-center gap-4 shadow-xl">
                <div className="p-2.5 rounded-full bg-primary/10 border border-primary/20 shadow-ai-glow">
                    <Sparkles className="w-5 h-5 text-primary" />
                </div>

                <div className="flex-1">
                    <h2 className="text-xs font-bold text-primary mb-1 tracking-widest uppercase font-heading">AI Insight</h2>
                    <p className="text-foreground leading-relaxed font-medium">
                        Your AI usage increased <span className="text-white font-bold">24%</span> this week.
                        Response latency improved by <span className="text-emerald-400 font-bold">12%</span>.
                        <span className="text-muted-foreground ml-2">Consider scaling your plan for optimal performance.</span>
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
