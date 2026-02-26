import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { TrendingUp, BookMarked, Award, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Alex</h1>
        <p className="text-muted-foreground">Here's an overview of your financial learning journey.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <Award className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 since last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Insights Read</CardTitle>
            <BookMarked className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground">Top 5% of learners</p>
          </CardContent>
        </Card>
        <Card className="bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Market Pulse</CardTitle>
            <TrendingUp className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Steady</div>
            <p className="text-xs text-muted-foreground">Portfolio looking healthy</p>
          </CardContent>
        </Card>
        <Card className="bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
            <div className="w-4 h-4 text-primary font-bold">7</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7 Days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card overflow-hidden">
          <CardHeader>
            <CardTitle>Personalized Education</CardTitle>
            <CardDescription>Tailored insights based on your financial goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Based on your interest in <strong>Investing</strong> and <strong>Retirement Planning</strong>, we've generated new educational paths for you.
            </p>
            <Link 
              href="/dashboard/education" 
              className="btn-primary flex items-center justify-center gap-2"
            >
              Explore Recommendations <ArrowUpRight className="w-4 h-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest interactions and achievements.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Completed "Index Funds 101"', time: '2 hours ago' },
                { label: 'Updated profile preferences', time: 'Yesterday' },
                { label: 'Earned "Early Bird" badge', time: '3 days ago' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm border-b border-border pb-3 last:border-0 last:pb-0">
                  <span className="text-foreground">{item.label}</span>
                  <span className="text-muted-foreground text-xs">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}