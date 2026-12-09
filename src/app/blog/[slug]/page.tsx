import { notFound } from "next/navigation"
import { articles } from "@/config/articles"
import { roomImage, servicePages } from "@/config/service-pages"
import { site } from "@/config/site"
import { BackLink, EditorialContact, EditorialImage, EditorialLink } from "@/components/editorial"
import { JsonLd, organization, pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = articles.find(item => item.slug === slug)
  if (!article) notFound()
  return pageMetadata({ ...article, path: `/blog/${slug}`, image: roomImage(article.room), article: true })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = articles.find(item => item.slug === slug)
  if (!article) notFound()
  const service = servicePages.find(item => item.slug === article.service)
  const image = roomImage(article.room)

  return <main id="contenido" className="section editorial">
    <JsonLd value={{
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      image: `${site.url}/images/${image.photo}.webp`,
      author: organization,
      publisher: organization,
      mainEntityOfPage: `${site.url}/blog/${slug}`,
      inLanguage: "es-ES",
    }} />
    <article className="container">
      <BackLink href="/blog">Volver al blog</BackLink>
      <header className="editorial-header">
        <h1>{article.title}</h1>
        <p>{article.intro}</p>
      </header>
      <EditorialImage {...image} />
      <div className="editorial-copy">
        {article.sections.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
        <section className="editorial-checklist">
          <h2>Antes de empezar</h2>
          <ul>{article.checklist.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        {service && <EditorialLink href={`/${service.slug}`}>{service.shortTitle}</EditorialLink>}
        <EditorialContact location="blog_article" />
      </div>
    </article>
  </main>
}
