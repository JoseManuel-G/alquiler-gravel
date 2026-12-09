import { rooms } from "./content"

type ServicePage = {
  slug: string
  shortTitle: string
  title: string
  description: string
  intro: string
  room: (typeof rooms)[number]["id"]
  sections: readonly [string, string][]
  actions: readonly string[]
  faq: readonly [string, string][]
  related: readonly string[]
  article: string
}

const pages = [
  {
    slug: "home-staging-madrid",
    shortTitle: "Home staging en Madrid",
    title: "Home staging en Madrid para vender tu vivienda",
    description: "Preparamos tu piso en Madrid con home staging práctico. Reorganizamos los muebles, actualizamos los textiles y añadimos mobiliario temporal cuando hace falta.",
    intro: "En un piso amueblado, una mesa demasiado grande puede hacer que el salón parezca más pequeño. En uno vacío, cuesta imaginar dónde cabe el sofá. El home staging ayuda a que el comprador entienda cómo se usa cada estancia desde las fotos del anuncio.",
    room: "salon",
    sections: [
      ["Empezamos con lo que ya hay", "Probamos primero una distribución que despeje el paso y deje entrar luz. Si un sofá está en buen estado pero su tapizado domina la estancia, una funda lisa, cojines y textiles más claros pueden bastar. Retiramos de las fotografías los objetos personales y dejamos los muebles que ayudan a leer el espacio."],
      ["Cuándo tiene sentido añadir muebles", "Planteamos una pieza temporal cuando resuelve una necesidad concreta, como dar escala a un dormitorio vacío o mostrar que en el salón cabe una zona de comedor. El presupuesto acordado recoge el transporte, el montaje, la retirada y el plazo de uso."],
    ],
    actions: [
      "Reubicar el mobiliario y dejar libres los recorridos y los huecos de luz.",
      "Actualizar sofás y camas con fundas, cojines, ropa de cama y cortinas.",
      "Coordinar la retirada o el guardamuebles con proveedores externos si quieres conservar las piezas.",
      "Preparar las estancias principales para las fotografías y las primeras visitas.",
    ],
    faq: [
      ["¿Puede hacerse con la vivienda ocupada?", "Podemos trabajar con la vivienda habitada. Acordamos qué espacios deben seguir disponibles, dónde se guardan las pertenencias y cómo preparar la casa para las visitas sin alterar las rutinas más de lo necesario."],
      ["¿Tengo que cambiar todos los muebles?", "Reutilizamos las piezas útiles. Valoramos decoración o alquiler temporal únicamente cuando el mobiliario actual deja una estancia difícil de entender."],
      ["¿Cómo se presupuesta?", "Tras revisar el inmueble, definimos qué se conserva, qué se retira y qué se añade. Recibes un presupuesto cerrado con esas actuaciones y sus condiciones antes de aprobarlas."],
    ],
    related: ["preparar-vivienda-para-vender", "restauracion-y-puesta-a-punto"],
    article: "cuanto-cuesta-home-staging-madrid",
  },
  {
    slug: "preparar-vivienda-para-vender",
    shortTitle: "Preparar una vivienda para vender",
    title: "Preparar una vivienda para vender en Madrid",
    description: "De la revisión inicial a las fotografías. Diseñamos y coordinamos una puesta a punto adaptada al estado de tu vivienda y a tu fecha de venta.",
    intro: "Si vas a vender tu piso en Madrid, conviene decidir qué mejorar antes de hacer las fotografías. Una mano de pintura puede tener sentido en una estancia muy marcada, mientras que otra solo necesita luz, limpieza y un recorrido más despejado.",
    room: "recibidor",
    sections: [
      ["Qué revisamos durante la visita", "Miramos la vivienda como la verá quien entra por primera vez. Revisamos luz, circulación, olores, desperfectos visibles y qué debe cambiar para que el anuncio muestre bien la distribución. Si el piso ya está anunciado, contrastamos las fotos y el estado actual."],
      ["Del presupuesto a la sesión fotográfica", "Acordamos el alcance y el presupuesto antes de encargar los trabajos. Coordinamos el orden de las actuaciones, reservando la limpieza final para después del polvo y las reparaciones. Con las estancias listas, organizamos la fotografía inmobiliaria y revisamos qué imágenes explican mejor el piso."],
    ],
    actions: [
      "Preparar una lista de actuaciones por estancia y dependencias entre trabajos.",
      "Coordinar pintura, reparaciones, limpieza y mobiliario según las necesidades del piso.",
      "Revisar el resultado y preparar la vivienda para fotografías y visitas.",
    ],
    faq: [
      ["¿Tengo que sacar el piso del mercado?", "Depende del alcance y de cómo estén organizadas las visitas. Podemos planificar la puesta a punto y actualizar el anuncio en cuanto estén listas las nuevas fotografías."],
      ["¿Quién se encarga de la venta?", "La comercialización y la intermediación quedan a cargo del propietario o de su inmobiliaria. Habita Valor prepara la vivienda para esa etapa."],
    ],
    related: ["optimizacion-valor-inmobiliario", "home-staging-madrid"],
    article: "como-preparar-un-piso-antiguo-para-venderlo",
  },
  {
    slug: "reformas-para-vender-piso",
    shortTitle: "Pequeñas reformas antes de vender",
    title: "Pequeñas reformas para vender un piso en Madrid",
    description: "Prioriza pintura, luminarias, reparaciones y acabados antes de vender. Coordinamos las pequeñas reformas que merecen la pena para tu piso.",
    intro: "La renovación estética se concentra en lo que más afecta al uso y a la primera impresión. Si los frentes de cocina y la encimera funcionan, puede bastar con reparar bisagras, repintar puertas y cambiar tiradores. Revisamos cada caso antes de presupuestar.",
    room: "cocina",
    sections: [
      ["Qué arreglar primero", "Empezamos por incidencias que dificultan enseñar la vivienda, como una puerta que no cierra o una luminaria averiada. Si hay indicios de humedad o un problema de instalación, conviene identificar la causa con el profesional adecuado antes de invertir en acabados."],
      ["Cómo acotamos el alcance", "Comparamos conservar, reparar o sustituir cada elemento atendiendo al estado, el coste, el plazo y la obra que arrastra. Especificamos qué superficies se pintarán, qué materiales se conservan y qué piezas se cambian. Las variaciones se consultan antes de ampliar el presupuesto."],
    ],
    actions: [
      "Pintar paredes y techos después de resolver el origen de las manchas o daños.",
      "Reparar herrajes, rodapiés y pequeños desperfectos aprovechando acabados existentes.",
      "Actualizar tiradores e iluminación con el profesional que corresponda.",
      "Recuperar suelos de madera cuando su estado y espesor lo permiten.",
    ],
    faq: [
      ["¿Hay que renovar la cocina entera?", "Primero comprobamos si los muebles, la encimera y las instalaciones se pueden conservar. En una cocina funcional, los ajustes de acabado pueden tener más sentido antes de vender."],
      ["¿Cómo sé si una actuación compensa?", "Valoramos cómo mejora la presentación o el uso y qué inversión y plazo requiere. El precio final de venta depende también del mercado y de la negociación."],
    ],
    related: ["restauracion-y-puesta-a-punto", "optimizacion-valor-inmobiliario"],
    article: "que-reformas-hacer-antes-de-vender-un-piso",
  },
  {
    slug: "preparar-piso-heredado",
    shortTitle: "Preparar un piso heredado",
    title: "Cómo preparamos un piso heredado para vender en Madrid",
    description: "Prepara una vivienda heredada con un plan de inventario, retirada selectiva, reparaciones, limpieza y fotografía antes de ponerla en venta.",
    intro: "Al preparar una vivienda heredada, lo primero suele ser ordenar decisiones sobre objetos, llaves y acceso. Acordamos con las personas autorizadas cómo avanzar antes de proponer pintura, limpieza o cambios de mobiliario.",
    room: "dormitorio",
    sections: [
      ["Inventario y decisiones compartidas", "Separamos lo que los propietarios quieren conservar, lo que puede quedarse para las fotografías y lo que se autoriza a retirar. Acordamos dónde quedan las piezas pendientes de decidir y quién valida cada retirada, especialmente si hay varios propietarios."],
      ["Preparar la vivienda por etapas", "Una vez despejadas las zonas de trabajo, revisamos pintura, persianas, suelos y pequeños desperfectos. Programamos las actuaciones aprobadas, la limpieza final y las fotos. Podemos coordinar un traslado o almacenamiento externo para las piezas que la familia quiera conservar."],
    ],
    actions: [
      "Acordar inventario, acceso y autorizaciones de retirada.",
      "Planificar traslado, guardamuebles o retirada selectiva de lo acordado.",
      "Revisar el estado y coordinar una puesta a punto con presupuesto cerrado.",
      "Dejar documentado qué muebles se quedan antes de fotografiar.",
    ],
    faq: [
      ["¿Podemos conservar los muebles familiares?", "Sí. Reservamos las piezas que indiquéis y, si conviene liberar espacio, podemos coordinar su traslado a un domicilio o a un guardamuebles externo."],
      ["¿Podemos preparar el piso si hay varios titulares?", "Antes de encargar actuaciones necesitamos identificar quién autoriza los trabajos y la retirada de enseres. La situación jurídica y la venta de la herencia se gestionan con los profesionales que correspondan."],
    ],
    related: ["preparar-vivienda-para-vender", "restauracion-y-puesta-a-punto"],
    article: "como-preparar-una-vivienda-heredada-para-venderla",
  },
  {
    slug: "restauracion-y-puesta-a-punto",
    shortTitle: "Restauración y puesta a punto",
    title: "Restauración y puesta a punto de viviendas en Madrid",
    description: "Recuperamos suelos y acabados aprovechables y coordinamos las reparaciones y la limpieza profesional para presentar mejor tu vivienda.",
    intro: "Un parqué con desgaste superficial, una puerta desajustada o una cocina con herrajes vencidos pueden dar una impresión de abandono. La puesta a punto empieza por distinguir desgaste, suciedad y daño para elegir el tratamiento adecuado.",
    room: "salon",
    sections: [
      ["Recuperar los materiales que funcionan", "Revisamos el tipo de suelo, su estabilidad y si admite un nuevo tratamiento. En un parqué adecuado, el profesional puede proponer reparar piezas sueltas, lijar y barnizar. En laminados y materiales con poco margen, valoramos una limpieza específica o una reparación localizada."],
      ["Organizar la última revisión", "Programamos los trabajos que generan polvo antes de la limpieza detallada. Revisamos iluminación, tiradores, puertas y pasos libres al terminar. Dejamos tiempo para el secado de los acabados antes de colocar textiles, mover muebles o hacer fotografías."],
    ],
    actions: [
      "Evaluar el suelo y decidir la reparación o el mantenimiento que admite.",
      "Restaurar y barnizar madera en buen estado estructural con profesionales especializados.",
      "Reparar puertas, tiradores y remates que se usan durante la visita.",
      "Coordinar la limpieza profesional de las estancias antes de la sesión fotográfica.",
    ],
    faq: [
      ["¿Siempre se puede lijar el suelo?", "Depende del material y su espesor. La inspección permite valorar si el suelo admite lijado o si conviene tratar solo daños localizados."],
      ["¿Incluye retirada de muebles?", "Podemos coordinar una retirada selectiva o un traslado temporal si hace falta despejar las zonas de trabajo. Lo acordamos y presupuestamos antes de mover ninguna pieza."],
    ],
    related: ["reformas-para-vender-piso", "home-staging-madrid"],
    article: "como-mejorar-vivienda-sin-reforma-integral",
  },
  {
    slug: "optimizacion-valor-inmobiliario",
    shortTitle: "Optimización del valor inmobiliario",
    title: "Optimización del valor inmobiliario antes de vender",
    description: "Una auditoría de tu vivienda en Madrid para priorizar mejoras, controlar la inversión y decidir con un presupuesto cerrado antes de vender.",
    intro: "La optimización del valor inmobiliario comienza con una auditoría de la vivienda y de sus objetivos de venta. Una mejora merece atención si soluciona una objeción, facilita mostrar el espacio o mejora su presentación con un esfuerzo proporcionado.",
    room: "recibidor",
    sections: [
      ["Comparar alternativas antes de invertir", "Revisamos qué defectos penalizan la primera impresión, qué elementos aportan carácter y qué cambios dependen de otros trabajos. Si el propietario ya ha recibido comentarios de visitas, los usamos para distinguir un problema de presentación de uno de precio o distribución."],
      ["Presupuesto y punto de equilibrio", "La propuesta desglosa las actuaciones y su importe antes de ejecutarlas. Puedes comparar el coste con el aumento del precio que haría falta para recuperarlo. La estimación sirve para decidir qué actuaciones priorizar. La tasación y el precio de cierre dependen de otros factores."],
    ],
    actions: [
      "Auditar el estado, la presentación y los objetivos de venta.",
      "Ordenar actuaciones por coste, plazo e impacto sobre la experiencia de la visita.",
      "Preparar un presupuesto cerrado con las actuaciones que decidas aprobar.",
      "Coordinar y supervisar los trabajos y revisar el inmueble antes de las fotografías.",
    ],
    faq: [
      ["¿Ofrecéis tasaciones inmobiliarias?", "El estudio de Habita Valor se centra en qué preparar y cuánto costaría hacerlo. Una tasación formal debe encargarse a un profesional habilitado."],
      ["¿Puedo elegir solo parte de la propuesta?", "Sí. Revisamos qué actuaciones se pueden contratar por separado y cuáles dependen entre sí, para mantener un plan viable."],
    ],
    related: ["preparar-vivienda-para-vender", "reformas-para-vender-piso"],
    article: "que-reformas-hacer-antes-de-vender-un-piso",
  },
] as const satisfies readonly ServicePage[]

export const servicePages: readonly ServicePage[] = pages

export function roomImage(room: ServicePage["room"], phase: "before" | "after" = "after") {
  const visual = rooms.find(item => item.id === room)!
  return {
    photo: `${room}-${phase === "after" ? "despues" : "antes"}`,
    alt: visual[phase],
  }
}
