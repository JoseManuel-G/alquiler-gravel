import type { servicePages } from "./service-pages"

type Article = {
  slug: string
  title: string
  description: string
  intro: string
  room: (typeof servicePages)[number]["room"]
  service: string
  sections: readonly [string, string][]
  checklist: readonly string[]
}

export const articles: readonly Article[] = [
  {
    slug: "que-reformas-hacer-antes-de-vender-un-piso",
    title: "Qué reformas merece la pena hacer antes de vender un piso",
    description: "Aprende a priorizar reparaciones, pintura, luz y acabados antes de vender un piso, y a decidir qué trabajos dejar fuera del presupuesto.",
    intro: "Antes de pedir presupuesto, recorre la vivienda como lo haría alguien en su primera visita. Anota qué dificulta abrir una puerta, entender la distribución o imaginarse viviendo allí. Esa lista ayuda a distinguir una mejora útil de un cambio de gusto personal.",
    room: "cocina",
    service: "reformas-para-vender-piso",
    sections: [
      ["Resuelve primero lo que genera dudas", "Una persiana que no sube, una luz que falla o una mancha en el techo desvían la conversación hacia el estado del piso. Comprueba qué puede arreglarse con una intervención puntual y qué requiere diagnóstico. Pintar antes de solucionar una filtración complica el trabajo y deja al comprador con la misma duda. Si interviene un profesional, conserva el detalle de la reparación."],
      ["Compara conservar, reparar y cambiar", "Una encimera intacta y unos frentes firmes pueden seguir en uso aunque los tiradores se vean antiguos. Pide valorar ajuste de bisagras, limpieza y acabado antes de sustituir toda la cocina. Aplica la misma lógica a puertas y suelos. Contrasta cada opción por coste completo, tiempo de obra, secado, limpieza y coordinación."],
      ["Decide cuándo dejar un trabajo fuera", "Una distribución que funciona admite distintas preferencias. Si una reforma obliga a retrasar las fotos o implica una obra mayor, compárala con presentar el piso en buen estado y dejar al comprador la elección de materiales. Revisa qué aumento de precio necesitarías para recuperar la inversión y recuerda incluir la gestión y los impuestos aplicables."],
    ],
    checklist: ["Anota fallos visibles y localiza su causa.", "Pide el alcance cerrado de cada actuación.", "Reserva la limpieza y las fotografías para el final."],
  },
  {
    slug: "como-preparar-un-piso-antiguo-para-venderlo",
    title: "Cómo preparar un piso antiguo para venderlo",
    description: "Organiza la puesta a punto de un piso antiguo, conserva sus elementos de carácter y prepara mejores fotografías y visitas.",
    intro: "Un piso antiguo puede tener buena luz, madera aprovechable o puertas con carácter. La preparación ayuda a que esas cualidades se vean. Empieza por reconocer qué aporta valor al espacio y qué detalles proyectan falta de cuidado.",
    room: "recibidor",
    service: "preparar-vivienda-para-vender",
    sections: [
      ["Haz dos recorridos con finalidades distintas", "En el primero, toma notas sobre el estado de grifos, ventanas, persianas y puertas. En el segundo, mira la vivienda en el orden de una visita. Observa si desde la entrada se distingue el paso al salón y si se puede llegar a la ventana sin rodear muebles. Una foto desde la puerta de cada estancia ayuda a identificar qué objetos dominan el encuadre."],
      ["Conserva lo que cuenta bien la historia del piso", "Prueba limpiar y ajustar la carpintería antes de sustituirla. En un suelo de madera, pide a un profesional que confirme su estado antes de plantear un lijado. Un mueble antiguo puede aportar carácter si tiene espacio a su alrededor. En una estancia saturada, elige una pieza principal y guarda temporalmente las demás."],
      ["Prepara las fotos como parte del trabajo", "Ordena las tareas para que primero se hagan reparaciones, después pintura y al final limpieza y colocación. En el día de las fotos deja a mano las llaves, abre las cortinas y retira documentos y fotos personales. Registra qué muebles se quedan en la venta y comunica esa información a quien gestione el anuncio."],
    ],
    checklist: ["Comprueba puertas, persianas e iluminación.", "Conserva los elementos recuperables.", "Haz una revisión final desde la perspectiva de la visita."],
  },
  {
    slug: "cuanto-cuesta-home-staging-madrid",
    title: "Cuánto cuesta el home staging en Madrid",
    description: "Qué determina un presupuesto de home staging en Madrid y cómo comparar propuestas según el mobiliario, el montaje, las fotos y el plazo.",
    intro: "El coste de preparar un piso depende de cómo se utiliza hoy, de qué estancias necesitan trabajo y de cuánto tiempo debe mantenerse montado. Para comparar propuestas, empieza por comparar lo que incluye cada una.",
    room: "salon",
    service: "home-staging-madrid",
    sections: [
      ["Qué provoca diferencias entre presupuestos", "En un piso habitado se puede partir de redistribución, fundas, ropa de cama y retirada selectiva. En uno vacío puede ser útil amueblar temporalmente la zona que más cuesta imaginar. El acceso, el ascensor y las condiciones de carga afectan al transporte y al montaje. La duración del alquiler y una posible prórroga también cambian el total."],
      ["Qué pedir por escrito", "Solicita las estancias incluidas y qué piezas se conservan, retiran, añaden o alquilan. Comprueba los plazos, el transporte de ida y vuelta, el montaje, la retirada, la fotografía y los impuestos aplicables. Si la vivienda se mantiene anunciada más tiempo, pregunta cómo se tramita una ampliación y quién asume los daños durante el uso."],
      ["Cómo reducir el alcance con criterio", "Si el salón admite una nueva distribución con lo que ya hay, empieza por ahí. En un dormitorio, una cama vestida y una lámpara pueden dar escala antes de añadir más muebles. Si dos estancias compiten por recursos, prioriza la que explica mejor la distribución o cuya fotografía tendrá más peso en el anuncio."],
    ],
    checklist: ["Pide un presupuesto cerrado para las estancias acordadas.", "Compara plazos y costes de recogida.", "Deja por escrito las condiciones de la prórroga y de devolución."],
  },
  {
    slug: "como-mejorar-vivienda-sin-reforma-integral",
    title: "Cómo mejorar una vivienda sin hacer una reforma integral",
    description: "Una guía para mejorar un piso con pequeñas intervenciones de luz, pintura, acabados y distribución sin abrir una obra integral.",
    intro: "Puedes mejorar cómo se percibe una vivienda sin cambiar su distribución. La clave está en elegir actuaciones compatibles con lo que ya funciona y en ordenar el trabajo para evitar rehacer acabados.",
    room: "cocina",
    service: "restauracion-y-puesta-a-punto",
    sections: [
      ["Empieza por la luz y los recorridos", "Abre las cortinas y prueba distintas posiciones de los muebles antes de comprar luminarias. Retira lo que impide usar los pasos. Comprueba que cada lámpara funciona y que las zonas de trabajo, como la encimera o el escritorio, tienen luz suficiente. Si hay que manipular la instalación, encarga la actuación a un profesional cualificado."],
      ["Define dónde actuar sobre la superficie", "Con una pared limpia y sana puede bastar una reparación localizada. En superficies muy marcadas, una pintura uniforme puede dar continuidad. Decide si el suelo pide una limpieza específica, una reparación puntual o restauración. En la cocina, revisa herrajes y juntas antes de evaluar nuevas puertas o encimera."],
      ["Elige el orden de trabajo", "Haz primero los movimientos de muebles y las intervenciones que generan polvo. Sigue con ajustes, pintura y tratamientos de suelo. Deja que sequen y protege las superficies cuando vuelvan los muebles. Cierra con limpieza, textiles y revisión de las fotos. En una vivienda ocupada, tramita cada tramo para que queden estancias utilizables."],
    ],
    checklist: ["Prueba cambios de distribución antes de comprar.", "Contrasta el tratamiento con el material real.", "Separa trabajos de polvo, secado y limpieza."],
  },
  {
    slug: "como-preparar-una-vivienda-heredada-para-venderla",
    title: "Cómo preparar una vivienda heredada para venderla",
    description: "Un plan para organizar llaves, inventario, muebles y reparaciones al preparar un piso heredado para su venta.",
    intro: "Una vivienda heredada puede reunir recuerdos de varias personas y decisiones de varios titulares. Conviene acordar quién coordina la preparación y qué se autoriza antes de mover objetos o encargar trabajos.",
    room: "dormitorio",
    service: "preparar-piso-heredado",
    sections: [
      ["Haz un inventario útil para decidir", "Guarda primero documentación, fotografías y objetos de valor. Divide el mobiliario en piezas para conservar, dejar de momento y retirar con autorización. Etiqueta los objetos de destino dudoso y acuerda quién decide sobre ellos. Un inventario práctico indica el destino y el responsable de cada grupo, además de su ubicación."],
      ["Organiza accesos y trabajos", "Acordad quién guarda las llaves y qué suministros hacen falta para trabajar. Vaciar zonas de paso permite revisar fugas, carpintería y persianas con más claridad. Una vez identificadas las necesidades, pedid un presupuesto cerrado y un calendario que coordine la retirada, las reparaciones, la limpieza y las fotos."],
      ["Aclara qué se enseña y qué se vende", "Si una pieza ayuda a mostrar la escala de una estancia pero la familia quiere quedársela, coordinad cuándo se retirará. Puede ser después de las fotografías. Facilitad al propietario o a la agencia una lista de qué elementos quedan en la vivienda para que el anuncio y las visitas transmitan lo mismo."],
    ],
    checklist: ["Acordad quién autoriza actuaciones y retiradas.", "Separad documentación y efectos personales.", "Cerrad el alcance de la preparación antes de contratarla."],
  },
  {
    slug: "vender-piso-amueblado-o-vacio",
    title: "¿Es mejor vender un piso amueblado o vacío?",
    description: "Compara un piso amueblado, despejado o vacío y decide qué ayuda a explicar su distribución durante las fotografías y las visitas.",
    intro: "La elección depende de cómo se entiende el espacio. Un dormitorio vacío puede parecer pequeño porque cuesta calcular si cabe la cama. Un salón lleno puede provocar el mismo efecto al ocultar el recorrido. Con frecuencia resulta útil preparar una opción intermedia.",
    room: "salon",
    service: "home-staging-madrid",
    sections: [
      ["Cuándo ayuda dejar algunos muebles", "Conserva piezas proporcionadas y en buen estado que indiquen el uso de cada zona. Un sofá permite explicar dónde se reúne la familia. Una mesa pequeña puede mostrar que hay sitio para comer sin cerrar el paso. Antes de decidir, fotografía la estancia desde el ángulo que se usará en el anuncio."],
      ["Cuándo funciona mostrarlo vacío", "Si el mobiliario bloquea luz, ocupa demasiado o domina la estética, retirarlo puede revelar una buena planta. Limpia las marcas que queden en la pared y revisa cómo se ven los suelos. Un plano claro y fotos tomadas desde posiciones coherentes ayudan a suplir la falta de escala de los muebles."],
      ["Distingue presentación y condiciones de venta", "El mobiliario que se usa en las fotos puede retirarse antes de la entrega. Si hay alquiler temporal, acuerda cuándo desmontar y cómo organizar las visitas hasta entonces. Si hay piezas que sí forman parte de la venta, indícalo expresamente al propietario o a la agencia responsable del anuncio."],
    ],
    checklist: ["Compara fotos de una habitación con más y con menos mobiliario.", "Deja un paso cómodo entre piezas.", "Aclara qué se incluirá realmente en la entrega."],
  },
  {
    slug: "como-actualizar-muebles-antiguos-sin-sustituirlos",
    title: "Cómo actualizar muebles antiguos sin sustituirlos",
    description: "Aprovecha sofás, mesas y armarios con pequeños cambios de distribución, textiles, herrajes y acabado antes de vender.",
    intro: "Un mueble antiguo puede seguir cumpliendo su función y encajar en una presentación actual. Antes de cambiar el acabado, comprueba el estado de la pieza y qué papel desempeña en la estancia.",
    room: "dormitorio",
    service: "home-staging-madrid",
    sections: [
      ["Prueba primero cambios reversibles", "Separa un mueble oscuro de la ventana si reduce la luz. Cambia la posición de una mesa y observa qué ocurre con el paso. En un sofá firme, una funda bien ajustada, una manta lisa y cojines proporcionados pueden suavizar un estampado. Conserva en la habitación solo las piezas que participan de su uso."],
      ["Revisa herrajes y materiales antes de intervenir", "Si el problema está en un tirador o una bisagra, comprueba medidas y distancias entre tornillos. Para cambiar el acabado, identifica si se trata de madera maciza, chapa o laminado. Una intervención agresiva sobre una chapa fina puede dañarla. Pide asesoramiento si hay valor sentimental, material delicado o deterioro."],
      ["Agrupa texturas y reduce el ruido visual", "Combina pocos textiles en superficies grandes y guarda accesorios en los cajones. Una pieza destacada se lee mejor cuando el resto de la estancia tiene aire. Antes de aplicar un tratamiento definitivo, toma una foto con luz natural para ver si el cambio que falta es de acabado, de posición o simplemente de limpieza."],
    ],
    checklist: ["Identifica el material y el estado de cada pieza.", "Agota las opciones reversibles.", "Ajusta el mobiliario a la escala de la estancia."],
  },
  {
    slug: "que-hacer-con-los-muebles-antes-de-vender",
    title: "Qué hacer con los muebles antes de vender una vivienda",
    description: "Decide qué muebles conservar, trasladar, almacenar o retirar y coordina las fechas con la limpieza, las fotografías y las visitas.",
    intro: "Gestionar los muebles a tiempo evita retrasos cuando llegan pintores, personal de limpieza o fotógrafos. Haz la lista por destino de cada pieza y reserva espacio para manipularla con seguridad.",
    room: "recibidor",
    service: "preparar-piso-heredado",
    sections: [
      ["Divide por destino y por fecha", "Identifica qué conserva el propietario, qué puede quedar para las fotos, qué se traslada y qué se autoriza a retirar. Si una pieza va a otro domicilio, confirma medidas y acceso en ambos lugares. Si se guarda temporalmente, inventaría el estado con fotografías y acuerda cuándo podrá recogerse."],
      ["Compara la logística antes de reservar", "Pregunta quién desmonta, protege y vuelve a montar cada pieza. Verifica si hay ascensor, si las escaleras permiten el giro y cómo se organizará la carga. Si se plantea guardamuebles, comprueba duración, acceso, condiciones del servicio y qué incluye el seguro del proveedor."],
      ["Coordina los movimientos con la puesta a punto", "Reserva el traslado antes de tratar el suelo o pintar las paredes que los muebles tapaban. Para fotos y visitas conserva solo lo que ayuda a leer la estancia y puede mantenerse ordenado. Si retiras artículos después de la sesión, informa a quien publica el anuncio sobre lo que se verá en persona."],
    ],
    checklist: ["Haz el inventario antes de vaciar.", "Confirma destino, acceso y costes de recogida.", "Revisa que anuncio, visitas y entrega indiquen lo mismo."],
  },
]
