"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getServiceRecommendations } from "@/app/actions";
import { useEffect, useRef } from 'react';

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader, Check, Lightbulb } from "lucide-react";
import type { Service } from "@/lib/data";
import { SERVICES } from "@/lib/data";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
      Get Recommendations
    </Button>
  );
}

export function AiAdvisorClient() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const initialState = { message: "", error: false };
  const [state, formAction] = useFormState(getServiceRecommendations, initialState);

  useEffect(() => {
    if(state.message && !state.data) {
        toast({
            variant: state.error ? "destructive" : "default",
            title: state.error ? "An Error Occurred" : "Success",
            description: state.message,
        });
    }
    if (state.data) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  const getServiceByTitle = (title: string): Service | undefined => {
    return SERVICES.find(service => service.title.toLowerCase().includes(title.toLowerCase()));
  }

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Describe Your Needs</CardTitle>
            <CardDescription>Provide as much detail as possible for the best recommendations. For example: "My company is struggling with high AWS costs and manual server deployments."</CardDescription>
        </CardHeader>
        <CardContent>
            <form ref={formRef} action={formAction} className="space-y-6">
                <Textarea
                    name="userNeeds"
                    placeholder="Describe your current IT infrastructure, challenges, and goals..."
                    rows={5}
                    required
                    minLength={20}
                    className="text-base"
                />
                <SubmitButton />
            </form>

            {state.data && (
                <div className="mt-8 space-y-6 pt-6 border-t">
                    <h3 className="text-2xl font-bold font-headline">Your Personalized Recommendations</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {state.data.recommendedServices.map((serviceTitle) => {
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
                            {state.data.reasoning}
                        </AlertDescription>
                    </Alert>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
