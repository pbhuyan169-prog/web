import DashboardLayout from "../dashboard/layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TermsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Terms & Conditions</h1>
          <p className="text-muted-foreground">Please read these terms carefully before using SENTIVEST.</p>
        </div>

        <Card className="bg-card">
          <CardContent className="p-0">
            <ScrollArea className="h-[60vh] p-8 md:p-10">
              <div className="space-y-8 text-foreground/80">
                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">1. Acceptance of Terms</h3>
                  <p className="leading-relaxed">
                    By accessing and using SENTIVEST, you agree to be bound by these Terms and Conditions. If you do not agree to all of these terms, do not use this application.
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">2. Financial Education Purpose</h3>
                  <p className="leading-relaxed">
                    SENTIVEST provides educational information and insights powered by artificial intelligence. The content provided is for informational and educational purposes only and should NOT be construed as professional financial, investment, or legal advice.
                  </p>
                  <p className="mt-4 leading-relaxed italic">
                    Always consult with a qualified financial advisor before making significant financial decisions.
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">3. User Responsibility</h3>
                  <p className="leading-relaxed">
                    You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">4. Limitation of Liability</h3>
                  <p className="leading-relaxed">
                    SENTIVEST shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our services or for the cost of procurement of substitute goods and services.
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">5. Modifications</h3>
                  <p className="leading-relaxed">
                    We reserve the right to modify these terms at any time. Continued use of the platform following any such changes shall constitute your acceptance of such changes.
                  </p>
                </section>

                <div className="pt-10 text-sm text-muted-foreground">
                  Last updated: October 2023
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}