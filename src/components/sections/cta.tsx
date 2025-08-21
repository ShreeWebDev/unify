import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContactForm } from "../forms/contact-form";
import Image from "next/image";

export function Cta() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Want to WOW Your Customers?
                </h2>
                <div className="max-w-[600px] md:text-xl">
                 <ContactForm />
                </div>
            </div>
            <div className="hidden md:block">
                <Image src="/images/contact-us.png" width={550} height={550} alt="WOW your customers" data-ai-hint="abstract illustration" className="rounded-xl"/>
            </div>
        </div>
      </div>
    </section>
  );
}
