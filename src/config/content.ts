export const rooms = [
  {
    id: "salon",
    title: "Salón",
    before: "Salón antiguo con mueble de nogal, sofá floral y parqué de mosaico desgastado",
    after: "El mismo salón con paredes claras, el parqué restaurado y mobiliario ligero",
    changes: "Pintura cálida, recuperación del parqué, retirada del mueble de salón y decoración con textiles ligeros.",
  },
  {
    id: "dormitorio",
    title: "Dormitorio",
    before: "Dormitorio con cabecero de madera oscura, colcha estampada y cortinas gruesas",
    after: "El mismo dormitorio con textiles neutros, mobiliario sencillo y luz cálida",
    changes: "Paredes renovadas, textiles neutros, mobiliario ligero y luminarias sencillas.",
  },
  {
    id: "cocina",
    title: "Cocina",
    before: "Cocina con muebles de madera antiguos, tiradores tradicionales y luz fluorescente",
    after: "La misma cocina con los armarios repintados, nuevos tiradores y la encimera original",
    changes: "Actualización de los frentes existentes, tiradores, iluminación, limpieza y organización.",
  },
  {
    id: "recibidor",
    title: "Recibidor",
    before: "Recibidor con consola oscura, espejo de marco clásico y paredes beige",
    after: "El mismo recibidor con paredes claras, una consola ligera y un espejo sencillo",
    changes: "Pintura, sustitución de la lámpara, espejo sencillo y una consola que despeja el paso.",
  },
] as const

export type Room = (typeof rooms)[number]

export const benefits = [
  ["Mayor atractivo", "Una vivienda cuidada y bien presentada puede generar una mejor primera impresión."],
  ["Mayor potencial de venta", "Las mejoras adecuadas pueden contribuir a conseguir un mejor precio de comercialización."],
  ["Menos complicaciones", "Un único interlocutor se encarga de coordinar todos los trabajos necesarios."],
] as const

export const steps = [
  ["Analizamos tu vivienda", "Visitamos el inmueble, evaluamos su estado y detectamos sus oportunidades de mejora."],
  ["Diseñamos una estrategia rentable", "Priorizamos las actuaciones según el mercado, el presupuesto y el potencial de la vivienda. Recibes una propuesta personalizada con un presupuesto detallado."],
  ["Nos encargamos de todo", "Coordinamos a los profesionales de pintura, electricidad, carpintería, limpieza y decoración que necesite tu vivienda."],
  ["Preparamos tu vivienda para vender", "Dejamos la vivienda lista para las fotografías, las visitas y su presentación en el mercado."],
] as const

export const services = [
  {
    name: "Análisis y estrategia",
    summary: "Una visita para entender la vivienda y elegir las mejoras que merecen la inversión.",
    items: ["Visita y evaluación del estado", "Oportunidades de mejora y potencial comercial orientativo", "Presupuesto y priorización de actuaciones"],
    photo: "salon-despues",
    alt: "Salón de un piso madrileño, con parqué y distribución original",
  },
  {
    name: "Renovación estética",
    summary: "Pequeñas actuaciones que mejoran la luz, los acabados y la sensación de cuidado.",
    items: ["Pintura de paredes y techos", "Reparaciones y restauración de suelos", "Luminarias e iluminación", "Carpintería menor, tiradores y acabados"],
    photo: "cocina-despues",
    alt: "Cocina con los armarios existentes repintados y tiradores actualizados",
  },
  {
    name: "Puesta a punto",
    summary: "Espacios ordenados y despejados para que cada estancia se entienda desde la primera visita.",
    items: ["Limpieza profesional", "Organización y despersonalización", "Retirada, traslado o almacenamiento de muebles con tu aprobación"],
    photo: "recibidor-despues",
    alt: "Entrada despejada con una consola ligera y un espejo",
  },
  {
    name: "Home staging",
    summary: "Mobiliario y decoración seleccionados para destacar la luz y las proporciones de la vivienda.",
    items: ["Selección, alquiler y reorganización de mobiliario", "Textiles y decoración estratégica", "Distribución visual y preparación para visitas"],
    photo: "dormitorio-despues",
    alt: "Dormitorio con textiles neutros y decoración sencilla",
  },
  {
    name: "Preparación comercial",
    summary: "Una presentación cuidada para que el anuncio muestre la vivienda con claridad.",
    items: ["Fotografía inmobiliaria profesional", "Selección de fotografías", "Descripción comercial y asesoramiento para el anuncio"],
    photo: "salon-despues",
    alt: "Fotografía de presentación del salón con luz natural",
  },
] as const

export const audiences = [
  "Propietarios que quieren vender su vivienda",
  "Personas que han heredado un inmueble",
  "Propietarios de viviendas antiguas",
  "Inversores inmobiliarios",
  "Propietarios con una vivienda anunciada desde hace tiempo",
  "Inmobiliarias que quieren mejorar la presentación de sus inmuebles",
]

export const commitments = [
  "Presupuesto transparente",
  "Actuaciones personalizadas",
  "Gestión integral",
  "Coordinación de profesionales",
  "Seguimiento de los trabajos",
  "Enfoque orientado a la rentabilidad",
  "Aprobación previa del propietario",
]

export const faqs = [
  ["¿Cuánto cuesta el servicio?", "Depende del estado de la vivienda, la superficie y las actuaciones elegidas. Tras evaluar el inmueble, preparamos un presupuesto detallado para que puedas decidir qué aprobar."],
  ["¿Cuánto tiempo tarda la puesta a punto?", "El plazo depende del alcance de los trabajos y de la disponibilidad de los profesionales. Definimos una previsión después de la visita y la revisamos contigo al concretar el proyecto."],
  ["¿Es necesario hacer una reforma integral?", "El servicio se centra en pequeñas intervenciones. Priorizamos pintura, reparaciones, iluminación, recuperación de acabados o decoración según lo que necesite la vivienda."],
  ["¿Qué ocurre con mis muebles actuales?", "Valoramos cuáles conviene conservar, reorganizar o retirar. Cualquier traslado, almacenamiento o gestión de mobiliario se acuerda primero contigo."],
  ["¿Puedo contratar únicamente algunos servicios?", "Sí. La propuesta se adapta a tu vivienda. Puedes aprobar únicamente las actuaciones que encajen con tus objetivos y presupuesto."],
  ["¿Necesito comprar muebles nuevos?", "Podemos reutilizar y reorganizar los muebles existentes, añadir textiles o plantear un alquiler temporal cuando aporte valor."],
  ["¿Se puede alquilar mobiliario temporalmente?", "Sí, cuando encaje en la estrategia y haya disponibilidad. Incluimos sus costes y condiciones en la propuesta para que puedas decidir."],
  ["¿Quién coordina a los profesionales?", "Coordinamos a los profesionales y proveedores necesarios. Tendrás un único interlocutor para el presupuesto, la planificación y el seguimiento."],
  ["¿Tengo que estar presente durante los trabajos?", "Acordamos contigo cómo se accede a la vivienda, cómo se supervisan los trabajos y cuándo hace falta tu presencia."],
  ["¿También trabajáis con inmobiliarias?", "Sí. Podemos colaborar en la puesta a punto, el home staging, las fotografías y la presentación de inmuebles que gestionen."],
  ["¿Puedo contratar el servicio si mi vivienda ya está anunciada?", "Sí. Podemos revisar el estado de la vivienda y su presentación actual, y proponer mejoras para actualizar las fotografías o el anuncio."],
  ["¿Garantizáis que mi vivienda se venderá por un precio superior?", "El precio final depende del mercado, la demanda y la negociación. Nuestras propuestas buscan mejorar el atractivo de la vivienda. Cualquier simulación de rentabilidad es orientativa."],
] as const
