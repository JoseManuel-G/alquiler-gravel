export const rooms = [
  {
    id: "salon",
    title: "Salón",
    beforeImage: "/images/salon-antes-tv-vitrina.webp",
    afterImage: "/images/salon-despues-tv-ajustada.webp",
    before: "Salón con gotelé verde apagado, parqué mate y un televisor sobre una vitrina de madera con el barniz desgastado",
    after: "El mismo salón con paredes lisas en blanco cálido, el parqué pulido y el mismo televisor sobre un mueble bajo de roble claro",
    changes: "Alisado del gotelé, pintura en blanco cálido y pulido del parqué. Se conserva el televisor y se sustituye la vitrina desgastada por un mueble bajo de roble claro.",
  },
  {
    id: "dormitorio",
    title: "Dormitorio",
    beforeImage: "/images/dormitorio-antes-amueblado.webp",
    before: "Dormitorio con gotelé verde apagado, parqué mate, un baúl a los pies de la cama y una silla junto a la ventana",
    after: "El mismo dormitorio con paredes lisas y claras, el parqué pulido y textiles neutros",
    changes: "Alisado del gotelé, pintura en tono claro y pulido del parqué. Retirada del baúl y la silla, con textiles neutros y mobiliario ligero.",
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
    beforeImage: "/images/recibidor-antes-amueblado.webp",
    before: "Recibidor con gotelé verde apagado, parqué mate, un perchero con abrigos y varios muebles auxiliares",
    after: "El mismo recibidor con paredes lisas y claras, el parqué pulido y una consola ligera",
    changes: "Alisado del gotelé, pintura en tono claro y pulido del parqué. Retirada del perchero y los muebles auxiliares para despejar el paso.",
  },
] as const

export type Room = (typeof rooms)[number]

export const benefits = [
  ["Mayor atractivo", "Una vivienda cuidada y bien presentada puede generar una mejor primera impresión."],
  ["Mayor potencial de venta", "Las mejoras adecuadas pueden contribuir a conseguir un mejor precio de comercialización."],
  ["Menos complicaciones", "Un único interlocutor se encarga de coordinar todos los trabajos necesarios."],
] as const

export const steps = [
  ["Analizamos la vivienda", "Visitamos el inmueble y revisamos su estado, distribución, luz y presentación actual."],
  ["Identificamos las mejoras", "Priorizamos las intervenciones asequibles que más pueden aportar a la presentación de esa vivienda."],
  ["Diseñamos la propuesta", "Definimos qué conservar, qué actualizar y qué actuaciones dejar fuera. Recibes una propuesta ajustada a tu objetivo de venta."],
  ["Presentamos un presupuesto cerrado", "Antes de empezar, revisas el alcance, el plazo previsto y el importe de los trabajos propuestos."],
  ["Gestionamos las actuaciones", "Coordinamos a los profesionales necesarios, planificamos los trabajos aprobados y supervisamos el resultado."],
  ["Preparamos la salida al mercado", "Dejamos la vivienda lista para las fotografías y las visitas, según lo acordado."],
] as const

export const services = [
  {
    name: "Análisis y estrategia",
    summary: "Una visita para entender la vivienda y elegir las mejoras que merecen la inversión.",
    items: ["Visita y evaluación del estado", "Oportunidades de mejora y potencial comercial orientativo", "Presupuesto y priorización de actuaciones"],
    slug: "optimizacion-valor-inmobiliario",
    photo: "salon-despues",
    alt: "Salón de un piso madrileño, con parqué y distribución original",
  },
  {
    name: "Renovación estética",
    summary: "Pequeñas actuaciones que mejoran la luz, los acabados y la sensación de cuidado.",
    items: ["Pintura de paredes y techos", "Pequeñas reparaciones, restauración y barnizado de suelos", "Luminarias e iluminación", "Carpintería menor, tiradores y acabados"],
    slug: "reformas-para-vender-piso",
    photo: "cocina-despues",
    alt: "Cocina con los armarios existentes repintados y tiradores actualizados",
  },
  {
    name: "Puesta a punto",
    summary: "Espacios ordenados y despejados para que cada estancia se entienda desde la primera visita.",
    items: ["Limpieza profesional", "Organización y despersonalización", "Retirada selectiva y coordinación de mudanzas o guardamuebles"],
    slug: "restauracion-y-puesta-a-punto",
    photo: "recibidor-despues",
    alt: "Entrada despejada con una consola ligera y un espejo",
  },
  {
    name: "Home staging",
    summary: "Aprovechamos los muebles y textiles existentes y añadimos solo lo necesario para que se entienda cada estancia.",
    items: ["Reorganización del mobiliario y retirada selectiva", "Fundas, cojines, textiles y decoración temporal", "Alquiler temporal de mobiliario cuando haga falta"],
    slug: "home-staging-madrid",
    photo: "dormitorio-despues",
    alt: "Dormitorio con textiles neutros y decoración sencilla",
  },
  {
    name: "Preparación comercial",
    summary: "Una presentación cuidada para que el anuncio muestre la vivienda con claridad.",
    items: ["Fotografía inmobiliaria profesional", "Selección de fotografías", "Descripción comercial y asesoramiento para el anuncio"],
    slug: "preparar-vivienda-para-vender",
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
  ["¿Cuánto cuesta el servicio?", "Depende del estado de la vivienda, la superficie y las actuaciones elegidas. Tras evaluar el inmueble, presentamos un presupuesto cerrado para que puedas decidir qué aprobar."],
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
