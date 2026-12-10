import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { articles } from "@/config/articles"
import { roomImage, servicePages } from "@/config/service-pages"
import { legalReady } from "@/config/legal"
import { legalLinks, site } from "@/config/site"
import { BackLink, EditorialContact, EditorialImage, EditorialLink } from "@/components/editorial"
import { LegalPage } from "@/components/legal-page"
import { JsonLd, organization, pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return [...legalLinks.map(([, slug]) => ({ slug })), ...servicePages.map(({ slug }) => ({ slug }))]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = servicePages.find(item => item.slug === slug)
  if (service) {
    return pageMetadata({
      title: service.title, description: service.description, path: `/${slug}`, image: roomImage(service.room),
    })
  }
  const legal = legalLinks.find(([, path]) => path === slug)
  if (!legal) notFound()
  return {
    ...pageMetadata({ title: legal[0], description: `${legal[0]} de ${site.name}.`, path: `/${slug}` }),
    ...(!legalReady() && { robots: { index: false, follow: false } }),
  }
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params
  const legal = legalLinks.find(([, path]) => path === slug)
  if (legal) return <LegalPage slug={slug} title={legal[0]} />

  const service = servicePages.find(item => item.slug === slug)
  if (!service) notFound()

  const related = servicePages.filter(item => service.related.includes(item.slug))
  const article = articles.find(item => item.slug === service.article)
  const image = roomImage(service.room)
  return <main id="contenido" className="section editorial">
    <JsonLd value={{
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: organization,
      areaServed: organization.areaServed,
      url: `${site.url}/${slug}`,
      image: `${site.url}/images/${image.photo}.webp`,
    }} />
    <article className="container">
      <BackLink href="/#servicios">Todos los servicios</BackLink>
      <header className="editorial-header">
        <h1>{service.title}</h1>
        <p>{service.intro}</p>
        <EditorialContact location={slug} />
      </header>
      <EditorialImage {...image} />
      <div className="editorial-copy">
        {service.sections.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
        <section>
          <h2>Actuaciones habituales</h2>
          <ul>{service.actions.map(action => <li key={action}>{action}</li>)}</ul>
        </section>
        <section>
          <h2>Preguntas frecuentes</h2>
          <div className="faq-items editorial-faq">{service.faq.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary><p>{answer}</p>
          </details>)}</div>
        </section>
        <section>
          <h2>También te puede interesar</h2>
          <div className="editorial-related">
            {related.map(item => <EditorialLink key={item.slug} href={`/${item.slug}`}>{item.shortTitle}</EditorialLink>)}
            {article && <EditorialLink href={`/blog/${article.slug}`}>{article.title}</EditorialLink>}
          </div>
        </section>
      </div>
    </article>
  </main>
}
