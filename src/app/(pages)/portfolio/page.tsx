'use client';
import { useState } from 'react';
import { caseStudies, caseStudyCategories, caseStudyTechnologies } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CaseStudy } from '@/lib/data';

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Card id={study.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <Image
        src={study.image}
        alt={study.title}
        data-ai-hint={study.imageHint}
        width={600}
        height={400}
        className="w-full object-cover aspect-video"
      />
      <CardContent className="p-6">
        <div className="flex gap-2 mb-2">
          <Badge variant="secondary">{study.category}</Badge>
        </div>
        <h3 className="text-2xl font-bold font-headline mb-2">{study.title}</h3>
        <p className="text-muted-foreground mb-4">{study.outcome}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {study.tech.map(t => <Badge key={t} variant="outline">{t}</Badge>)}
        </div>
        {study.testimonial && (
            <div className="border-l-4 border-primary pl-4 italic text-muted-foreground mt-4">
                "{study.testimonial.text}"
                <p className="font-semibold not-italic mt-2 text-foreground">{study.testimonial.author}, {study.testimonial.company}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function PortfolioPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeTech, setActiveTech] = useState('All');

    const filteredStudies = caseStudies.filter(study => {
        const categoryMatch = activeCategory === 'All' || study.category === activeCategory;
        const techMatch = activeTech === 'All' || study.tech.includes(activeTech as any);
        return categoryMatch && techMatch;
    });

  return (
    <div className="py-12 md:py-24">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-6xl font-bold font-headline">Our Portfolio</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our case studies to see how we've delivered measurable results and transformed businesses.
          </p>
        </div>

        <Card className="mb-8 p-4 bg-secondary/50">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <span className="font-semibold">Filter by:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full md:w-auto">
              <Select onValueChange={setActiveCategory} defaultValue="All">
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {caseStudyCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select onValueChange={setActiveTech} defaultValue="All">
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Technology" />
                </SelectTrigger>
                <SelectContent>
                  {caseStudyTechnologies.map(tech => <SelectItem key={tech} value={tech}>{tech}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>

        {filteredStudies.length === 0 && (
            <div className="text-center col-span-full py-16">
                <p className="text-xl text-muted-foreground">No case studies match the current filters.</p>
            </div>
        )}
      </div>
    </div>
  );
}
