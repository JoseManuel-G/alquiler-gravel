"use client"

import Image from "next/image"
import { ChevronsLeftRight } from "lucide-react"
import { useId, useRef, useState } from "react"
import type { Room } from "@/config/content"
import { track } from "@/lib/analytics"

const imageSizes = {
  hero: "(max-width: 860px) 94vw, (max-width: 1240px) 55vw, 700px",
  gallery: "(max-width: 768px) 94vw, (max-width: 1200px) 58vw, 735px",
}

export function Comparison({ room, hero = false }: { room: Room; hero?: boolean }) {
  const [amount, setAmount] = useState(50)
  const tracked = useRef(false)
  const descriptionId = useId()
  const sizes = imageSizes[hero ? "hero" : "gallery"]
  const beforeImage = "beforeImage" in room ? room.beforeImage : `/images/${room.id}-antes.webp`
  const afterImage = "afterImage" in room ? room.afterImage : `/images/${room.id}-despues.webp`

  return <div className={hero ? "comparison comparison-hero" : "comparison"} style={{ "--position": `${amount}%` } as React.CSSProperties}>
    <Image src={afterImage} alt={room.after} fill sizes={sizes} loading={hero ? "eager" : undefined} fetchPriority={hero ? "high" : undefined} />
    <div className="comparison-before">
      <Image src={beforeImage} alt={room.before} fill sizes={sizes} loading={hero ? "eager" : undefined} fetchPriority={hero ? "high" : undefined} />
    </div>
    <span id={descriptionId} className="sr-only">Usa las flechas del teclado o arrastra el deslizador para comparar ambas imágenes.</span>
    <span className="comparison-badge comparison-badge-before" aria-hidden="true">Antes</span>
    <span className="comparison-badge comparison-badge-after" aria-hidden="true">Después</span>
    <div className="comparison-line" aria-hidden="true"><div className="comparison-handle"><ChevronsLeftRight size={23} strokeWidth={1.6} /></div></div>
    <input aria-label={`Comparar el antes y el después de ${room.title.toLowerCase()}`} aria-describedby={descriptionId} aria-valuetext={`${amount}% de la imagen del antes`} type="range" min="0" max="100" step="1" value={amount} onChange={event => {
      setAmount(event.currentTarget.valueAsNumber)
      if (!tracked.current) {
        tracked.current = true
        track("comparison_interaction", { room: room.id, location: hero ? "hero" : "gallery" })
      }
    }} />
  </div>
}
