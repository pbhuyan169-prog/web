import { NavMain } from "@/components/nav-main";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden md:block sticky top-0 h-screen">
        <NavMain />
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="md:hidden h-16 border-b border-border flex items-center px-6 bg-card">
          <span className="text-xl font-bold tracking-widest text-primary">SENTIVEST</span>
        </header>
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}