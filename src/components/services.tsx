"use client"

import { ArrowUpRight, Brush, Camera, ClipboardList, Layers3, Sofa } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { services } from "@/config/content"

const serviceIcons = [ClipboardList, Brush, Layers3, Sofa, Camera]

export function Services() {
  const [selected, setSelected] = useState(0)
  const service = services[selected]
  return <div className="services-layout">
    <div className="service-list" role="group" aria-label="Selecciona una categoría de servicios">
      {services.map((item, index) => {
        const Icon = serviceIcons[index]
        return <button className="service-button" aria-pressed={index === selected} key={item.name} type="button" onClick={() => setSelected(index)}>
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
          <span>{item.name}</span><ArrowUpRight size={17} aria-hidden="true" />
        </button>
      })}
    </div>
    <div className="service-detail" aria-live="polite">
      <figure className="service-photo">
        <Image src={`/images/${service.photo}.webp`} alt={service.alt} fill sizes="(max-width: 720px) 90vw, 36vw" />
        <figcaption className="image-credit">Simulación visual</figcaption>
      </figure>
      <div className="service-text">
        <h3>{service.name}</h3><p>{service.summary}</p>
        <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
        <Link className="text-link service-more" href={`/${service.slug}`}>Conocer el servicio <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </div>
}
