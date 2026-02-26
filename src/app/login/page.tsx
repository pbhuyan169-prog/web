import Link from "next/link";
import Image from "next/image";
import { Eye, Apple } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Branding Section */}
      <div className="relative w-full md:w-[45%] lg:w-[40%] h-64 md:h-screen overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1550565118-3d1448da4881?auto=format&fit=crop&q=80&w=1000"
          alt="Login Background"
          fill
          className="object-cover"
          priority
          data-ai-hint="finance analytics"
        />
        <div className="absolute inset-0 overlay-gradient" />
        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-10">
          <div className="logo text-2xl font-bold tracking-widest">
            <span className="text-primary-foreground">SENTIVEST</span>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Welcome Back,<br />Your Insights Wait
            </h2>
            <div className="flex gap-2">
              <div className="w-6 h-2 rounded-full bg-primary" />
              <div className="w-2 h-2 rounded-full bg-white/30" />
              <div className="w-2 h-2 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16 lg:p-24">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Log in to Sentivest</h1>
            <p className="text-muted-foreground">
              Don't have an account? <Link href="/register" className="text-primary hover:underline font-medium">Create one</Link>
            </p>
          </div>

          <form className="space-y-5" action="/dashboard">
            <input type="email" placeholder="Email" className="input-field" required />

            <div className="relative">
              <input type="password" placeholder="Enter your password" className="input-field pr-10" required />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <Eye className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-end">
              <Link href="#" className="text-sm text-primary hover:underline">Forgot password?</Link>
            </div>

            <button type="submit" className="btn-primary py-4 text-base shadow-lg shadow-primary/20">
              Log in
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-4 text-muted-foreground">Or log in with</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button type="button" className="btn-social">
                <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
                Google
              </button>
              <button type="button" className="btn-social">
                <Apple className="w-5 h-5" />
                Apple
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}