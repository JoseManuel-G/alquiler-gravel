"use client"

import { ArrowUpRight, Armchair, BedDouble, CookingPot, DoorOpen } from "lucide-react"
import { useState } from "react"
import { rooms } from "@/config/content"
import { Comparison } from "./comparison"

const icons = [Armchair, BedDouble, CookingPot, DoorOpen]

export function Gallery() {
  const [selected, setSelected] = useState(0)
  const room = rooms[selected]

  return <div className="gallery-layout">
    <div className="gallery-controls">
      <div className="room-list" role="group" aria-label="Estancia que quieres comparar">
        {rooms.map((item, index) => {
          const Icon = icons[index]
          return <button key={item.id} type="button" className="room-button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <Icon size={20} strokeWidth={1.55} aria-hidden="true" />
            <span>{item.title}</span><ArrowUpRight size={16} aria-hidden="true" />
          </button>
        })}
      </div>
      <div className="gallery-description" aria-live="polite">
        <span className="eyebrow">Actuaciones simuladas</span>
        <p>{room.changes}</p>
      </div>
    </div>
    <figure className="gallery-figure">
      <Comparison key={room.id} room={room} />
      <figcaption className="caption">Simulación visual ilustrativa · {room.title}</figcaption>
    </figure>
  </div>
}
