import { AiInsightBar } from "@/components/dashboard/AiInsightBar";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { UsageChart } from "@/components/dashboard/UsageChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { PromptPanel } from "@/components/dashboard/PromptPanel";

export default function Dashboard() {
  return (
    <main className="flex-1 p-6 md:p-10 flex flex-col relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <header className="relative z-10 flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-sm">Welcome back, analyze your AI operations.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center cursor-pointer hover:bg-white/[0.02] shadow-sm transition-all duration-300 hover:shadow-ai-glow">
            <span className="font-semibold text-sm">US</span>
          </div>
        </div>
      </header>

      <section className="relative z-10 flex-1 max-w-7xl w-full mx-auto flex flex-col gap-6">
        <AiInsightBar />

        <KpiCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UsageChart />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>

        <div className="mt-auto">
          <PromptPanel />
        </div>
      </section>
    </main>
  );
}
