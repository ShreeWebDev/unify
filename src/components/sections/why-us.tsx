import Image from "next/image";
import { Button } from "../ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { whyChooseUsReasons } from "@/lib/data";

export function WhyUs() {
  return (
    <section className="w-full py-20 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full -z-10" style={{background: 'radial-gradient(circle at 10% 20%, hsl(var(--primary)/.1) 0%, transparent 50%)'}}></div>
      <div className="absolute bottom-0 right-0 w-1/2 h-full -z-10" style={{background: 'radial-gradient(circle at 90% 80%, hsl(var(--accent)/.1) 0%, transparent 50%)'}}></div>

      <div className="container px-4 md:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          <div className="flex items-center justify-center relative">
            <Image
              src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/4155c990725319.5e1eee4de82cc.gif"
              width={550}
              height={550}
              unoptimized
              data-ai-hint="business team working"
              alt="Team working on cloud solutions"
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
            />
          </div>
          <div className="space-y-6">
             <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Why Choose Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              A Partnership for Growth
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              We don't just provide services; we build partnerships. Our approach is rooted in deep technical expertise and a commitment to delivering tangible business outcomes.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
                {whyChooseUsReasons.map((reason) => (
                    <div key={reason.title} className="flex items-start gap-4">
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
            <div>
                <Button asChild>
                    <Link href="/about">Learn More About Us</Link>
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
