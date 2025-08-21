import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SERVICES } from "@/lib/data";
import Link from "next/link";
import { MoveRight } from "lucide-react";

export function ServicesOverview() {
  return (
    <section id="services" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
             <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              End-to-End Cloud Solutions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From cloud migration to security and cost optimization, we provide end-to-end solutions to elevate your IT infrastructure.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
            {SERVICES.map((service) => (
              <Link href={`/services/${service.slug}`} key={service.slug} className="group">
                <Card className="h-full bg-background transition-all duration-300 hover:bg-secondary/80 hover:-translate-y-2">
                    <CardHeader className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-primary/10 w-fit">
                                <service.Icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                        </div>
                        <CardDescription className="text-muted-foreground group-hover:text-foreground/90">{service.shortDescription}</CardDescription>
                        <div className="flex items-center text-sm font-medium text-primary group-hover:underline pt-4">
                            Learn More <MoveRight className="ml-2 h-4 w-4" />
                        </div>
                    </CardHeader>
                </Card>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
