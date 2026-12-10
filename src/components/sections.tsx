import Image from "next/image"
import { ArrowDown, ArrowUpRight, Check, CircleHelp, Eye, House, MapPin, Plus, TrendingUp } from "lucide-react"
import { audiences, benefits, commitments, faqs, rooms, steps } from "@/config/content"
import { site } from "@/config/site"
import { captureMode, leadSettings } from "@/lib/env"
import { Comparison } from "./comparison"
import { ContactLink, StudyLink, WhatsApp } from "./links"
import { Services } from "./services"
import { Gallery } from "./gallery"
import { Calculator } from "./calculator"
import { LeadForm } from "./lead-form"

export function Hero() {
  return <section id="inicio" className="hero">
    <div className="container hero-layout">
      <div className="hero-copy">
        <p className="eyebrow hero-location"><MapPin size={14} strokeWidth={1.65} aria-hidden="true" /> Optimización inmobiliaria · Madrid</p>
        <h1>Tu vivienda vale<br className="hero-break" /> <em>más de lo que</em><br className="hero-break" /> imaginas.</h1>
        <p className="hero-description">Preparamos viviendas para vender en Madrid. Identificamos qué mejoras merecen la pena, coordinamos a los profesionales y supervisamos el resultado.</p>
        <div className="hero-actions">
          <StudyLink location="hero">Descubre el potencial de tu vivienda</StudyLink>
          <a className="text-link" href="#como-funciona">Cómo funciona <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-figure">
        <Comparison room={rooms[0]} hero />
        <figcaption className="hero-caption caption">
          <span><span className="caption-dot" aria-hidden="true" /> Simulación visual ilustrativa</span>
          <span>Desliza para comparar</span>
        </figcaption>
      </figure>
    </div>
  </section>
}

const benefitIcons = [Eye, TrendingUp, House]

export function Benefits() {
  return <section className="benefits section">
    <div className="container">
      <div className="split-heading">
        <div>
          <p className="eyebrow ruled">Una inversión bien elegida</p>
          <h2>No necesitas una gran reforma para mejorar el valor de tu vivienda.</h2>
        </div>
        <div className="intro-copy">
          <p>La decoración anticuada, los pequeños desperfectos o una presentación poco cuidada pueden influir en la primera impresión del comprador, en su oferta y en el tiempo de venta.</p>
          <p>Priorizamos actuaciones asequibles y coordinamos los trabajos aprobados desde la primera visita hasta las fotografías del anuncio.</p>
        </div>
      </div>
      <div className="benefit-grid">
        {benefits.map(([title, copy], index) => {
          const Icon = benefitIcons[index]
          return <div className="benefit" key={title}>
            <Icon size={26} strokeWidth={1.45} aria-hidden="true" />
            <h3>{title}</h3><p>{copy}</p>
          </div>
        })}
      </div>
    </div>
  </section>
}

export function Process() {
  return <section id="como-funciona" className="process section">
    <div className="container process-layout">
      <div>
        <p className="eyebrow ruled">Cómo funciona</p>
        <h2>De tu vivienda actual a su mejor versión.</h2>
        <figure className="process-photo">
          <Image src="/images/dormitorio-despues.webp" alt={rooms[1].after} fill sizes="(max-width: 768px) 92vw, 42vw" />
          <figcaption className="image-credit">Simulación visual</figcaption>
        </figure>
      </div>
      <ol className="process-steps">
        {steps.map(([title, copy], index) => <li key={title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{title}</h3><p>{copy}</p></div>
        </li>)}
      </ol>
    </div>
  </section>
}

export function ServiceSection() {
  return <section id="servicios" className="section services">
    <div className="container">
      <div className="split-heading">
        <div><p className="eyebrow ruled">Nuestros servicios</p><h2>Solo las mejoras que tu vivienda necesita.</h2></div>
        <p className="intro-copy">Puedes contratar solo las actuaciones que aporten valor a tu vivienda. Adaptamos la propuesta a su estado, tu presupuesto y tus objetivos de venta.</p>
      </div>
      <Services />
    </div>
  </section>
}

export function TransformationSection() {
  return <section id="antes-y-despues" className="section transformations">
    <div className="container">
      <div className="split-heading">
        <div><p className="eyebrow ruled">Antes y después</p><h2>La misma vivienda. Una percepción completamente diferente.</h2></div>
        <p className="intro-copy">Explora qué pueden conseguir la pintura, la luz y una distribución más despejada en estancias de un piso madrileño.</p>
      </div>
      <Gallery />
    </div>
  </section>
}

export function CalculatorSection() {
  return <section id="rentabilidad" className="section profitability">
    <div className="container">
      <div className="section-heading centered">
        <p className="eyebrow ruled">Calculadora</p>
        <h2>¿Cuánto podría revalorizarse tu vivienda?</h2>
        <p>Introduce el valor actual para comparar tres escenarios de subida de precio. Si añades el coste de las mejoras, verás cuánto tendría que subir para recuperar la inversión.</p>
      </div>
      <Calculator />
    </div>
  </section>
}

export function Audience() {
  return <section className="section audience">
    <div className="container audience-layout">
      <figure className="audience-photo">
        <Image src="/images/recibidor-despues.webp" alt={rooms[3].after} fill sizes="(max-width: 768px) 92vw, 48vw" />
        <figcaption className="image-credit">Simulación visual</figcaption>
      </figure>
      <div>
        <p className="eyebrow ruled">Para quién es</p>
        <h2>Cada vivienda tiene un potencial diferente.</h2>
        <ul className="audience-list">{audiences.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
      </div>
    </div>
  </section>
}

export function Coordination() {
  return <section className="section coordination">
    <div className="container coordination-layout">
      <div>
        <p className="eyebrow ruled">Un único interlocutor</p>
        <h2>Tú decides vender. Nosotros nos encargamos de preparar tu vivienda.</h2>
        <p>Coordinamos pintores, electricistas, carpinteros, profesionales de limpieza, mudanzas, decoradores, proveedores de mobiliario y fotógrafos, según lo que necesites. Tú apruebas el presupuesto y las actuaciones antes de empezar.</p>
        <StudyLink className="button button-light" location="coordination">Analiza tu vivienda</StudyLink>
      </div>
      <ul className="commitments">{commitments.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
    </div>
  </section>
}

export function AgencySection() {
  return <section id="inmobiliarias" className="section agencies">
    <div className="container split-heading">
      <div>
        <p className="eyebrow ruled">Para inmobiliarias</p>
        <h2>Preparamos la vivienda para que tu equipo pueda comercializarla.</h2>
      </div>
      <div className="intro-copy">
        <p>Colaboramos en pisos antiguos, heredados o con una presentación mejorable. Analizamos qué actuaciones merecen la pena, preparamos un presupuesto cerrado y coordinamos a los profesionales hasta dejar el inmueble listo para las fotografías y las visitas.</p>
        <p>La agencia conserva la relación con el propietario y la intermediación de la compraventa. Nuestro trabajo se centra en la preparación de la vivienda.</p>
        <div className="contact-channels"><ContactLink method="email" location="agencies">Hablar sobre una colaboración</ContactLink></div>
      </div>
    </div>
  </section>
}

export function Faq() {
  return <section className="section faq">
    <div className="container faq-layout">
      <div>
        <p className="eyebrow ruled"><CircleHelp size={15} aria-hidden="true" /> Preguntas frecuentes</p>
        <h2>Antes de dar el primer paso.</h2>
        <a className="text-link" href="#contacto">Cuéntanos tu caso <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="faq-items">
        {faqs.map(([question, answer]) => <details key={question} name="preguntas">
          <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}

export function Contact() {
  return <section id="contacto" className="section contact">
    <div className="container contact-layout">
      <div className="contact-copy">
        <p className="eyebrow ruled">Estudio personalizado</p>
        <h2>Descubre el verdadero potencial de tu vivienda.</h2>
        <p>Cuéntanos cómo es tu vivienda y estudiaremos qué actuaciones podrían mejorar su atractivo y potencial de venta.</p>
        <p className="contact-location"><MapPin size={17} aria-hidden="true" /> {site.area}</p>
        <div className="contact-channels">
          <ContactLink method="email" location="contact" />
          <ContactLink method="phone" location="contact" />
          <WhatsApp location="contact" />
        </div>
      </div>
      <LeadForm enabled={captureMode() === "public" && !!leadSettings()} />
    </div>
  </section>
}
