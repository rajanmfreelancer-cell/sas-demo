"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, Settings, Zap } from "lucide-react";

const activities = [
    { id: 1, type: "action", text: "User generated blog post about 'AI Trends'", time: "Just now", icon: FileText, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { id: 2, type: "system", text: "Model GPT-4 responded in 1.2s", time: "2m ago", icon: Zap, color: "text-primary", bg: "bg-primary/10" },
    { id: 3, type: "prompt", text: "Prompt tuned for 'Sales Copy'", time: "15m ago", icon: MessageSquare, color: "text-accent", bg: "bg-accent/10" },
    { id: 4, type: "system", text: "System auto-scaled processing power", time: "1h ago", icon: Settings, color: "text-muted-foreground", bg: "bg-surface" },
];

export function ActivityFeed() {
    return (
        <div className="bg-surface border border-border rounded-2xl p-6 h-[400px] flex flex-col relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none z-10" />

            <div className="mb-6 relative z-10">
                <h3 className="text-lg font-heading font-semibold text-foreground">AI Activity</h3>
                <p className="text-sm text-muted-foreground mt-1">Real-time system logs</p>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 pb-8 space-y-4 relative z-10">
                {activities.map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.15 }}
                            className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/[0.02] transition-colors"
                        >
                            <div className={`p-2 rounded-lg ${activity.bg} ${activity.color} border border-border/50 shrink-0`}>
                                <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-foreground truncate">{activity.text}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
