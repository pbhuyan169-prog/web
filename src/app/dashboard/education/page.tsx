"use client"

import { useState } from "react";
import { personalizedFinancialEducationRecommendations, type PersonalizedFinancialEducationRecommendationsOutput } from "@/ai/flows/personalized-financial-education-recommendations-flow";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, ExternalLink, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const INTEREST_OPTIONS = ["Investing", "Budgeting", "Retirement", "Real Estate", "Crypto", "Taxes"];
const GOAL_OPTIONS = ["Save for House", "Debt Reduction", "Early Retirement", "Wealth Building"];

export default function EducationPage() {
  const [interests, setInterests] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PersonalizedFinancialEducationRecommendationsOutput | null>(null);

  const toggleItem = (list: string[], setList: (val: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleGenerate = async () => {
    if (interests.length === 0 || goals.length === 0) return;
    setLoading(true);
    try {
      const output = await personalizedFinancialEducationRecommendations({
        interests,
        financialGoals: goals
      });
      setResults(output);
    } catch (error) {
      console.error("Error generating recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-primary" />
          Smart Learning
        </h1>
        <p className="text-muted-foreground">AI-powered educational insights tailored just for you.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Selection Sidebar */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Personalize Insights</CardTitle>
            <CardDescription>Select what you're interested in and your goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold">Interests</label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map(opt => (
                  <Badge 
                    key={opt}
                    variant={interests.includes(opt) ? "default" : "outline"}
                    className="cursor-pointer py-1.5 px-3"
                    onClick={() => toggleItem(interests, setInterests, opt)}
                  >
                    {opt}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold">Financial Goals</label>
              <div className="flex flex-wrap gap-2">
                {GOAL_OPTIONS.map(opt => (
                  <Badge 
                    key={opt}
                    variant={goals.includes(opt) ? "default" : "outline"}
                    className="cursor-pointer py-1.5 px-3"
                    onClick={() => toggleItem(goals, setGoals, opt)}
                  >
                    {opt}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              onClick={handleGenerate} 
              disabled={loading || interests.length === 0 || goals.length === 0}
              className="w-full btn-primary"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
              Generate Insights
            </Button>
          </CardFooter>
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-6">
          {!results && !loading && (
            <div className="h-64 border-2 border-dashed border-muted rounded-xl flex items-center justify-center text-muted-foreground bg-muted/10 p-10 text-center">
              Select your preferences and click Generate to see personalized financial insights.
            </div>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Card key={i} className="animate-pulse bg-card">
                  <CardHeader className="h-24 bg-muted/50" />
                </Card>
              ))}
            </div>
          )}

          {results && (
            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="pt-6">
                  <h3 className="font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> AI Summary
                  </h3>
                  <p className="text-sm text-foreground leading-relaxed">{results.summary}</p>
                </CardContent>
              </Card>

              <div className="grid gap-4">
                {results.recommendations.map((rec, i) => (
                  <Card key={i} className="bg-card hover:border-primary/50 transition-all group">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="mb-2">{rec.category}</Badge>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">{rec.title}</CardTitle>
                      <CardDescription className="text-foreground/80 leading-relaxed pt-2">
                        {rec.description}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <a 
                        href="#" 
                        onClick={(e) => e.preventDefault()}
                        className="text-primary text-sm font-semibold hover:underline"
                      >
                        Read Full Article &rarr;
                      </a>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}