import { AiAdvisorClient } from "@/components/ai/advisor-client";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "AI Service Advisor",
  description: "Get personalized IT service recommendations based on your needs.",
};

export default function AiAdvisorPage() {
  return (
    <div className="py-12 md:py-24">
      <div className="container max-w-4xl">
        <div className="text-center space-y-4 mb-12">
            <div className="inline-block p-4 bg-primary/10 rounded-full">
                <Sparkles className="h-10 w-10 text-primary" />
            </div>
          <h1 className="text-4xl md:text-6xl font-bold font-headline">AI Service Advisor</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Not sure where to start? Describe your IT challenges, and our AI will recommend the most relevant services to help you achieve your goals.
          </p>
        </div>
        <AiAdvisorClient />
      </div>
    </div>
  );
}
