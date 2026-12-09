import Image from "next/image"
import Link from "next/link"
import { articles } from "@/config/articles"
import { roomImage } from "@/config/service-pages"
import { pageMetadata } from "@/lib/seo"

const title = "Blog sobre preparar viviendas para vender"
const description = "Guías para propietarios sobre home staging, pequeñas mejoras, pisos heredados y preparación de viviendas para vender en Madrid."

export const metadata = pageMetadata({ title, description, path: "/blog", image: roomImage("salon") })

export default function BlogPage() {
  return <main id="contenido" className="section editorial">
    <div className="container">
      <header className="editorial-header">
        <h1>Blog de Habita Valor</h1>
        <p>{description}</p>
      </header>
      <div className="blog-grid">{articles.map(article => {
        const image = roomImage(article.room)
        return <article className="blog-card" key={article.slug}>
          <div className="blog-card-image">
            <Image src={`/images/${image.photo}.webp`} alt={image.alt} fill sizes="(max-width: 660px) 92vw, (max-width: 960px) 44vw, 30vw" />
            <span className="image-credit">Simulación visual</span>
          </div>
          <div className="blog-card-body">
            <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.description}</p>
          </div>
        </article>
      })}</div>
    </div>
  </main>
}
