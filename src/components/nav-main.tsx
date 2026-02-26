"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, User, ShieldCheck, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Education', href: '/dashboard/education', icon: BookOpen },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Terms', href: '/terms', icon: ShieldCheck },
];

export function NavMain() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col h-full bg-card border-r border-border w-64">
      <div className="p-6">
        <Link href="/dashboard" className="text-2xl font-bold tracking-widest text-primary">
          SENTIVEST
        </Link>
      </div>
      <div className="flex-1 px-4 py-4 space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              pathname === item.href 
                ? "bg-primary text-primary-foreground" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary")} />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </div>
      <div className="p-4 border-t border-border">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </Link>
      </div>
    </nav>
  );
}