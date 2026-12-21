import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/analytics/WhatsAppLink";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SERVICES, SERVICE_DETAILS, serviceWhatsApp } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() { return SERVICES.map(({ slug }) => ({ slug })); }

async function getService(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return SERVICES.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = await getService(params);
  if (!service) return {};
  const details = SERVICE_DETAILS[service.slug];
  return {
    title: `${details.heading} | DS Despachante`,
    description: details.description,
    alternates: { canonical: `/servicos/${service.slug}` },
    openGraph: { type: "website", locale: "pt_BR", url: `/servicos/${service.slug}`, title: `${details.heading} | DS Despachante`, description: details.description },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = await getService(params);
  if (!service) return null;
  const details = SERVICE_DETAILS[service.slug];
  const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: details.heading, description: details.description, areaServed: { "@type": "City", name: "Guarujá" }, provider: { "@type": "LocalBusiness", name: "DS Despachante Guarujá", url: "https://dsdespachanteguaruja.com.br" } };
  const Icon = service.icon;
  const relatedServices = (details.relatedSlugs ?? []).map((slug) => SERVICES.find((item) => item.slug === slug)).filter((item): item is (typeof SERVICES)[number] => Boolean(item));
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /><div className="min-h-screen bg-white"><Navbar /><main id="conteudo-principal" className="pt-20"><section className="bg-stone-950 py-16 text-white sm:py-24"><div className="container mx-auto px-4"><Link href="/#servicos" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/75 underline-offset-4 hover:text-secondary hover:underline"><ArrowLeft className="size-4" />Voltar aos serviços</Link><div className="mt-10 grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center"><div className="max-w-3xl"><div className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground"><Icon className="size-7" /></div><p className="mt-7 text-sm font-bold uppercase tracking-[.16em] text-secondary">Despachante em Guarujá</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">{details.heading}</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{details.description}</p><Button size="lg" asChild className="mt-8 h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90"><WhatsAppLink href={serviceWhatsApp(service.title)} source="service_page_hero" service={service.slug}><MessageCircle className="mr-2 size-5" />Falar sobre este serviço</WhatsAppLink></Button></div><div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority /></div></div></div></section><section className="py-16 sm:py-20"><div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_.8fr] lg:items-start"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-secondary-foreground">Atendimento DS</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{details.heading}</h2><p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{details.description}</p><ul className="mt-6 space-y-3">{details.points.map((point) => <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-secondary-foreground" />{point}</li>)}</ul>{details.legalSource && <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground"><a className="underline underline-offset-4" href={details.legalSource.url} target="_blank" rel="noopener noreferrer">{details.legalSource.label}</a></p>}{relatedServices.length > 0 && <nav aria-label="Serviços relacionados" className="mt-8"><h3 className="font-bold">Serviços relacionados</h3><ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{relatedServices.map((item) => <li key={item.slug}><Link className="text-primary underline underline-offset-4" href={`/servicos/${item.slug}`}>{SERVICE_DETAILS[item.slug].heading}</Link></li>)}</ul></nav>}<p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">As etapas, documentos e prazos dependem da situação concreta e das informações oficiais da notificação ou do veículo. A equipe pode orientar você após entender o caso.</p></div><div className="rounded-2xl border border-border bg-accent/50 p-6"><p className="font-bold">Precisa de ajuda?</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Envie uma mensagem pelo WhatsApp e explique o que você precisa.</p><WhatsAppLink href={serviceWhatsApp(service.title)} source="service_page_contact" service={service.slug} className="mt-5 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:text-secondary-foreground hover:underline">Falar com a DS <ArrowRight className="ml-2 size-4" /></WhatsAppLink></div></div></section></main><Footer /></div></>;
}
