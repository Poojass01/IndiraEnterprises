import { notFound } from "next/navigation";
import { servicesData, getServiceBySlug } from "@/lib/services-data";
import ServiceDetailClient from "./ServiceDetailClient";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | Indira Enterprises`,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // Find prev/next services for navigation
  const currentIndex = servicesData.findIndex((s) => s.slug === slug);
  const prevService =
    currentIndex > 0 ? servicesData[currentIndex - 1] : null;
  const nextService =
    currentIndex < servicesData.length - 1
      ? servicesData[currentIndex + 1]
      : null;

  return (
    <ServiceDetailClient
      service={service}
      prevService={prevService ? { slug: prevService.slug, title: prevService.title } : null}
      nextService={nextService ? { slug: nextService.slug, title: nextService.title } : null}
    />
  );
}
