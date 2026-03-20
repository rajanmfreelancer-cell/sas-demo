"use client";

import { LayoutDashboard, Box, Activity, SquareTerminal, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "AI Models", href: "/models", icon: Box },
    { name: "Usage", href: "/usage", icon: Activity },
    { name: "Activity", href: "/activity", icon: SquareTerminal },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 border-r border-border bg-background flex flex-col pt-8 pb-4 px-4 sticky top-0 h-screen">
            <div className="mb-10 px-2 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-ai-glow">
                    <div className="w-3 h-3 rounded-full bg-background" />
                </div>
                <span className="font-heading font-semibold text-lg tracking-wide text-foreground">
                    Nexus AI
                </span>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 relative group",
                                isActive
                                    ? "text-primary bg-primary/10"
                                    : "text-muted-foreground hover:text-foreground hover:bg-surface"
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full shadow-ai-glow" />
                            )}
                            <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "group-hover:text-foreground")} />
                            <span className="font-medium tracking-wide">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
