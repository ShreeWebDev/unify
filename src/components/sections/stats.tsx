import { stats } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Stats() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <Card key={stat.label} className="bg-secondary/50 border-0 text-center p-4">
                  <CardHeader>
                    <CardTitle className="text-5xl font-bold font-headline text-primary">{stat.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-muted-foreground">{stat.label}</p>
                  </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
