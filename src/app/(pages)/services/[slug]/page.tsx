
import { notFound } from 'next/navigation';
import { SERVICES } from '@/lib/data';
import ServiceDetailClient from './client';

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  
  if (!service) {
    notFound();
  }
  
  return <ServiceDetailClient service={service} params={params} />;
}
