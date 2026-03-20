export default function UsagePage() {
    return (
        <main className="flex-1 p-6 md:p-10 flex flex-col relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <header className="relative z-10 flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-heading font-bold tracking-tight">API Usage</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Detailed breakdown of tokens and API calls.</p>
                </div>
            </header>

            <div className="relative z-10 flex-1 flex items-center justify-center border border-border/50 border-dashed rounded-2xl bg-surface/30">
                <div className="text-center">
                    <h2 className="text-xl font-semibold mb-2 text-foreground">Usage Metrics</h2>
                    <p className="text-muted-foreground">Detailed metrics are coming soon.</p>
                </div>
            </div>
        </main>
    );
}
