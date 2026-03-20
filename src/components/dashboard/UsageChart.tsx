"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { time: "00:00", reqs: 120 },
    { time: "04:00", reqs: 210 },
    { time: "08:00", reqs: 480 },
    { time: "12:00", reqs: 850 },
    { time: "16:00", reqs: 620 },
    { time: "20:00", reqs: 340 },
    { time: "24:00", reqs: 180 },
];

export function UsageChart() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-border rounded-2xl p-6 h-[400px] flex flex-col relative overflow-hidden group"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="mb-6 relative z-10">
                <h3 className="text-lg font-heading font-semibold text-foreground">Usage Analytics</h3>
                <p className="text-sm text-muted-foreground mt-1">API requests over the last 24 hours</p>
            </div>

            <div className="flex-1 w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorReqs" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7C8CFF" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#7C8CFF" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#12121A',
                                border: '1px solid #1E1E2A',
                                borderRadius: '12px',
                                boxShadow: '0 0 20px rgba(124, 140, 255, 0.15)',
                                color: '#E5E7EB',
                            }}
                            itemStyle={{ color: '#7C8CFF', fontWeight: 'bold' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="reqs"
                            stroke="#7C8CFF"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorReqs)"
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
