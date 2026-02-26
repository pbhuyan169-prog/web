import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background text-center">
      <div className="max-w-3xl space-y-8">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
          <span className="text-primary">SENTIVEST</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Empowering your financial future through intelligent insights and personalized education.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Link 
            href="/register" 
            className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-4 w-full sm:w-auto"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/login" 
            className="btn-social text-lg px-8 py-4 w-full sm:w-auto"
          >
            Sign In
          </Link>
        </div>
      </div>
      
      <footer className="mt-20 text-muted-foreground text-sm">
        &copy; {new Date().getFullYear()} SENTIVEST. All rights reserved.
      </footer>
    </main>
  );
}