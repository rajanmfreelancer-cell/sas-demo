"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Users, Zap, Coins, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const data = [
    { title: "Total Requests", value: "124,592", trend: "+12%", isUp: true, icon: Zap },
    { title: "Active Users", value: "8,432", trend: "+5%", isUp: true, icon: Users },
    { title: "Cost / Tokens", value: "$432.10", trend: "-2%", isUp: false, icon: Coins },
    { title: "Accuracy", value: "98.4%", trend: "+1.2%", isUp: true, icon: Target },
];

export function KpiCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {data.map((item, index) => {
                const Icon = item.icon;
                return (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="group bg-surface border border-border rounded-2xl p-5 hover:scale-[1.02] hover:shadow-ai-glow transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-[140px]"
                    >
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />

                        <div className="flex justify-between items-start mb-2 relative z-10">
                            <div className="p-2 bg-background rounded-lg border border-border text-muted-foreground group-hover:text-primary transition-colors">
                                <Icon className="w-5 h-5" />
                            </div>
                            <div className={cn(
                                "flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full",
                                item.isUp ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
                            )}>
                                {item.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {item.trend}
                            </div>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-muted-foreground text-sm font-medium mb-1">{item.title}</h3>
                            <p className="text-2xl font-bold text-foreground tracking-tight font-heading">{item.value}</p>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
