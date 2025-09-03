"use client";

import { useState } from 'react';
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader, Lightbulb, Info } from "lucide-react";
import type { Service } from "@/lib/data";
import { SERVICES } from "@/lib/data";

export function AiAdvisorClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [userNeeds, setUserNeeds] = useState('');
  const [recommendations, setRecommendations] = useState<{
    recommendedServices: string[];
    reasoning: string;
  } | null>(null);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Static recommendation logic based on keywords
    setTimeout(() => {
      const needs = userNeeds.toLowerCase();
      const recommendedServices: string[] = [];
      let reasoning = "Based on your description, I recommend the following services: ";
      
      // Keyword-based recommendation logic
      if (needs.includes('cloud') || needs.includes('aws') || needs.includes('azure') || needs.includes('migration')) {
        recommendedServices.push('Cloud Migration');
        reasoning += "Cloud Migration to modernize your infrastructure, ";
      }
      
      if (needs.includes('devops') || needs.includes('automation') || needs.includes('deployment') || needs.includes('ci/cd')) {
        recommendedServices.push('DevOps & Automation');
        reasoning += "DevOps & Automation to streamline your development processes, ";
      }
      
      if (needs.includes('security') || needs.includes('compliance') || needs.includes('breach') || needs.includes('protection')) {
        recommendedServices.push('Security & Compliance');
        reasoning += "Security & Compliance to protect your assets, ";
      }
      
      if (needs.includes('network') || needs.includes('infrastructure') || needs.includes('server') || needs.includes('hardware')) {
        recommendedServices.push('Network & Infrastructure');
        reasoning += "Network & Infrastructure to optimize your systems, ";
      }
      
      if (needs.includes('endpoint') || needs.includes('device') || needs.includes('laptop') || needs.includes('mobile')) {
        recommendedServices.push('Endpoint Management');
        reasoning += "Endpoint Management to secure and manage your devices, ";
      }
      
      if (needs.includes('cost') || needs.includes('budget') || needs.includes('expensive') || needs.includes('optimization')) {
        recommendedServices.push('Cost Optimization');
        reasoning += "Cost Optimization to reduce your expenses, ";
      }
      
      // Default recommendations if no keywords match
      if (recommendedServices.length === 0) {
        recommendedServices.push('Cloud Migration', 'DevOps & Automation', 'Security & Compliance');
        reasoning = "Based on current industry trends and common IT challenges, these core services would provide the most value for your organization.";
      } else {
        reasoning = reasoning.slice(0, -2) + ".";
      }
      
      setRecommendations({
        recommendedServices,
        reasoning
      });
      setIsLoading(false);
    }, 1500);
  };

  const getServiceByTitle = (title: string): Service | undefined => {
    return SERVICES.find(service => service.title.toLowerCase().includes(title.toLowerCase()));
  }

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Describe Your Needs</CardTitle>
            <CardDescription>Provide as much detail as possible for the best recommendations. For example: "My company is struggling with high AWS costs and manual server deployments."</CardDescription>
            <Alert className="mt-4">
              <Info className="h-4 w-4" />
              <AlertTitle>Static Recommendation Engine</AlertTitle>
              <AlertDescription>
                This version uses keyword-based analysis for Azure Static Web Apps compatibility. For AI-powered recommendations, contact us directly.
              </AlertDescription>
            </Alert>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
                <Textarea
                    value={userNeeds}
                    onChange={(e) => setUserNeeds(e.target.value)}
                    placeholder="Describe your current IT infrastructure, challenges, and goals..."
                    rows={5}
                    required
                    minLength={20}
                    className="text-base"
                />
                <Button type="submit" size="lg" disabled={isLoading} className="w-full">
                  {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Get Recommendations
                </Button>
            </form>

            {recommendations && (
                <div className="mt-8 space-y-6 pt-6 border-t">
                    <h3 className="text-2xl font-bold font-headline">Your Personalized Recommendations</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {recommendations.recommendedServices.map((serviceTitle) => {
                             const service = getServiceByTitle(serviceTitle);
                             return service ? (
                                <Card key={service.slug} className="bg-secondary/50">
                                    <CardHeader>
                                        <div className="flex items-center gap-3">
                                            <service.Icon className="h-6 w-6 text-primary" />
                                            <CardTitle>{service.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                </Card>
                            ) : null;
                        })}
                    </div>
                     <Alert>
                        <Lightbulb className="h-4 w-4" />
                        <AlertTitle className="font-headline">Reasoning</AlertTitle>
                        <AlertDescription className="text-base">
                            {recommendations.reasoning}
                        </AlertDescription>
                    </Alert>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
