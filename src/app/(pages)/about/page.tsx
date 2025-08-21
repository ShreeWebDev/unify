import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills, whyChooseUsReasons, teamMembers } from '@/lib/data';
import { CheckCircle2, Award, Users } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="py-12 md:py-24">
      <div className="container">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4">About UnifyServices</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are a collective of senior cloud architects and engineers specializing in transforming enterprise IT landscapes. Our focus is on delivering secure, scalable, and cost-effective cloud solutions that drive business innovation and operational excellence.
          </p>
        </section>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold font-headline mb-6">Our Professional Philosophy</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {whyChooseUsReasons.map(reason => (
                    <div key={reason.title} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                            <reason.Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">{reason.title}</h3>
                            <p className="text-sm text-muted-foreground">{reason.description}</p>
                        </div>
                    </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1 space-y-8">
             <Card>
              <CardHeader>
                <CardTitle className="font-headline">Shared Certifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <span>Microsoft Certified: Azure Solutions Architect Expert</span>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <span>AWS Certified Solutions Architect – Associate</span>
                </div>
                 <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <span>HashiCorp Certified: Terraform Associate</span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        <section className="mt-16">
            <h2 className="text-3xl font-bold font-headline mb-6 text-center">Collective Technical Skills</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, skillList]) => (
                <Card key={category}>
                <CardHeader>
                    <CardTitle className="text-lg font-headline">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                    {skillList.map(skill => (
                        <li key={skill} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{skill}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
                </Card>
            ))}
            </div>
        </section>
      </div>
    </div>
  );
}
