# Habita Valor

Web para preparar viviendas antes de vender en Madrid. Incluye seis páginas de servicios, un blog con ocho guías, una sección para inmobiliarias, comparadores visuales, una calculadora orientativa y un formulario en dos pasos.

La marca, el dominio y los canales de contacto se editan en [src/config/site.ts](src/config/site.ts). Los servicios y artículos se amplían en [src/config/service-pages.ts](src/config/service-pages.ts) y [src/config/articles.ts](src/config/articles.ts). Las fotografías de `public/images/` se presentan como simulaciones ilustrativas. La propuesta comercial se presupuesta de forma individual.

La calculadora aplica una curva exponencial ilustrativa al valor actual `V` y a la inversión prevista `I`. El aumento simulado es `V × 0,15 × (1 − exp(−(I / V) / 0,10))`. El precio de equilibrio es `V + I`, y el saldo tras la reforma es el aumento simulado menos `I`. El techo y la escala de la curva son supuestos del modelo. [src/lib/calculator.ts](src/lib/calculator.ts)

## Desarrollo local

Requiere Node.js 22.12 o posterior. El repositorio y Vercel usan Node.js 24.

```sh
npm ci
cp .env.example .env.local
npm run dev
npm run lint
npm run typecheck
npm run build
```

La web se abre en `http://localhost:3000`. La interfaz, las páginas y los comparadores se pueden revisar con la captación cerrada.

## Supabase

1. En un proyecto nuevo, ejecuta [001_leads.sql](supabase/001_leads.sql) en **SQL Editor**. El proyecto donde ya está `public.leads` tiene aplicada esa migración.
2. En ambos casos, aplica una vez [002_lead_notifications.sql](supabase/002_lead_notifications.sql) antes de activar la recogida de solicitudes de esta versión. Crea la cola de correo, sus permisos y un disparador para las nuevas solicitudes. Las filas anteriores se conservan.
3. En **Table Editor → leads** puedes consultar las solicitudes. La tabla `lead_notifications` permite comprobar el estado de cada aviso interno y confirmación. Ambas quedan restringidas a los roles autorizados de Supabase.
4. Si necesitas un entorno de pruebas separado, aplica las dos migraciones allí y configura juntos la URL y la clave privada de ese proyecto en **Preview**.

El formulario conserva la validación en cliente y servidor, el campo trampa y la idempotencia. La función de Supabase limita a cinco altas cada quince minutos por huella HMAC. Crear una solicitud y sus dos notificaciones es una única transacción de base de datos. El formulario confirma la recepción de la solicitud después del guardado. Cada correo se envía por separado después de responder y un fallo SMTP queda registrado sin revertir el alta.

| Estado | Significado |
| --- | --- |
| `pending` | El correo está en cola. Queda así si falta la configuración SMTP o la función se detiene antes de reclamarlo. |
| `sending` | Una invocación está procesando el correo. |
| `sent` | El servidor SMTP aceptó el mensaje. La llegada al buzón se comprueba por separado. |
| `failed` | El envío falló y se guardó un código técnico. Se puede reintentar cuando vence la espera, con un máximo de cinco intentos. |
| `review` | El resultado SMTP es incierto o el proceso terminó antes de registrarlo. Revisa el buzón y el registro del proveedor antes de autorizar un nuevo intento. |

Los reintentos respetan la espera indicada en `next_attempt_at`. Dos invocaciones concurrentes reclaman filas distintas. Una invocación procesa hasta dos notificaciones disponibles. Cada una tiene un `Message-ID` estable derivado de su `id`. Los envíos aceptados quedan fuera de la cola de reintentos. Un estado `sending` con más de diez minutos pasa a `review` cuando el trabajador vuelve a consultar la cola.

## Variables en Vercel

En **consultora → Settings → Environment Variables**, elige el entorno al que corresponde cada valor. Después haz un **Redeploy** para que se apliquen los cambios. Mantén activas las variables de sistema de Vercel para detectar el entorno y distinguir las solicitudes de producción.

| Variable | Valor o uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase. Conserva la existente si el proyecto sigue siendo el mismo. |
| `HABITA_SUPABASE_URL` | Opcional. Prioriza esta URL en el servidor si quieres apuntar a otro proyecto Supabase. |
| `HABITA_SUPABASE_SERVER_KEY` | Clave privada `sb_secret_…` o `service_role` del mismo proyecto que la URL efectiva. Marca **Sensitive**. |
| `HABITA_RATE_LIMIT_SECRET` | Opcional. Secreto independiente de al menos 32 caracteres para mantener estable el límite al rotar la clave de Supabase. |
| `HABITA_LEGAL_OPERATOR` | Nombre completo o razón social del titular. Variable de servidor. |
| `HABITA_LEGAL_TAX_ID` | NIF del titular. Marca **Sensitive** para protegerlo en el panel de Vercel. |
| `HABITA_LEGAL_ADDRESS` | Domicilio del titular que corresponda publicar. Marca **Sensitive**. |
| `HABITA_CAPTURE_MODE` | En Vercel Production, el valor por defecto es `public` con los datos legales completos y aprobados. Usa `closed` para pausar el formulario y `test` para permitir solo la prueba protegida. En local y Preview se mantiene cerrado por defecto. |
| `HABITA_INDEXING_ENABLED` | Con los textos aprobados, Vercel Production permite la indexación por defecto. Usa `false` para pausarla. Preview queda fuera del índice. |
| `HABITA_TEST_TOKEN` | Secreto de al menos 32 caracteres para la prueba controlada. Solo es necesario en modo `test`. Marca **Sensitive**. |
| `HABITA_NOTIFICATION_TOKEN` | Secreto distinto de al menos 32 caracteres para acceder al reintento de correo. Marca **Sensitive**. |
| `SMTP_HOST` | `smtp.dondominio.com`, o el servidor de salida indicado para el buzón en DonDominio. |
| `SMTP_PORT` | `587`, puerto documentado por DonDominio para STARTTLS. |
| `SMTP_SECURE` | `false` en el puerto 587. Nodemailer exige STARTTLS y valida el certificado. Si el proveedor indica TLS implícito por 465, usa `true`. |
| `SMTP_USER` | `hola@habitavalor.es`. Usa la dirección completa de la cuenta autenticada. |
| `SMTP_PASSWORD` | Contraseña del buzón de correo. Marca **Sensitive**. |
| `CONTACT_EMAIL` | `hola@habitavalor.es`. Destinatario del correo interno. También recibe la confirmación ficticia en modo de prueba. |
| `NEXT_PUBLIC_GA4_ID` | Opcional. ID de medición real de la propiedad GA4. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Opcional. ID de etiqueta de Google Ads de la cuenta. |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Etiqueta de la acción principal de solicitud. |
| `NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL` | Etiqueta de la acción secundaria de clic en teléfono. |
| `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` | Etiqueta de la acción secundaria de clic en WhatsApp. |

Guarda las contraseñas y tokens exclusivamente en Vercel o en tu archivo local ignorado por Git. Puedes generar los tokens con `openssl rand -hex 32`. El dominio canónico se toma de `site.url`.

### DonDominio y envío

En DonDominio, abre el dominio **habitavalor.es**, entra en **Correo** y localiza el buzón `hola@habitavalor.es`. Consulta la configuración de cliente del buzón. El usuario es la dirección completa y la contraseña es la del buzón. [Guía oficial de DonDominio para SMTP con STARTTLS](https://www.dondominio.com/es/help/88/como-configuro-las-cuentas-correo-en-microsoft-outlook/)

Vercel permite conexiones salientes por 465 y 587. La aplicación usa Node.js y `after()` con la cola de Supabase para desacoplar el envío de la respuesta del formulario. Comprueba que DonDominio acepte los envíos autenticados desde tu despliegue. [Guía de envío de correo en Vercel](https://vercel.com/kb/guide/sending-emails-from-an-application-on-vercel)

Si el proveedor rechaza las conexiones desde Vercel o el envío resulta inestable, la alternativa es un servicio transaccional por HTTPS como Resend. Configura y verifica `habitavalor.es` con los registros que indique el proveedor, conserva el correo entrante en DonDominio y sustituye el transporte en [src/lib/lead-notifications.ts](src/lib/lead-notifications.ts). Mantén el registro en Supabase y usa el identificador de notificación como clave de idempotencia cuando el proveedor la admita. [Configurar Resend con Next.js](https://resend.com/docs/send-with-nextjs)

### Prueba de correo con datos ficticios

1. Aplica la migración `002`, guarda las variables SMTP y un `HABITA_TEST_TOKEN`, y despliega con `HABITA_CAPTURE_MODE=test`. Para probar con las variables de Preview, usa un entorno local con un Supabase de pruebas. El comando usa el dominio canónico de producción.
2. Ejecuta la prueba desde tu terminal. Usa el token del entorno que estés comprobando. La API solo acepta un objeto vacío y genera los datos ficticios en el servidor.

```sh
read -rsp 'HABITA_TEST_TOKEN ' HABITA_TEST_TOKEN
export HABITA_TEST_TOKEN
printf '\n'
node --input-type=module <<'JS'
import { randomUUID } from 'node:crypto'

const submissionId = randomUUID()
const response = await fetch('https://www.habitavalor.es/api/leads', {
  method: 'POST',
  redirect: 'error',
  headers: {
    'Content-Type': 'application/json',
    'Idempotency-Key': submissionId,
    Authorization: 'Bearer ' + process.env.HABITA_TEST_TOKEN,
  },
  body: '{}',
})
console.log('HTTP', response.status, 'Solicitud', submissionId)
process.exitCode = response.status === 201 ? 0 : 1
JS
unset HABITA_TEST_TOKEN
```

3. Tras un `201`, busca el identificador en `public.leads`. En `public.lead_notifications`, comprueba que las notificaciones `internal` y `confirmation` pasan a `sent`. Revisa tu bandeja de entrada y spam. En la prueba, ambos mensajes van a `CONTACT_EMAIL`. El aviso interno lleva el asunto «Nueva solicitud de estudio | Habita Valor» y recoge los datos ficticios, la fecha y la referencia.
4. Si una notificación está en `failed` o sigue en `pending`, corrige la causa y ejecuta el reintento cuando corresponda. Usa `review` para conciliar el resultado con el proveedor antes de tocar el estado. Si reanudas una notificación revisada, registra la decisión y devuelve la fila concreta a `failed` solo cuando hayas comprobado que carece de entrega.

```sh
read -rsp 'HABITA_NOTIFICATION_TOKEN ' HABITA_NOTIFICATION_TOKEN
export HABITA_NOTIFICATION_TOKEN
printf '\n'
node --input-type=module <<'JS'
const response = await fetch('https://www.habitavalor.es/api/lead-notifications', {
  method: 'POST',
  redirect: 'error',
  headers: { Authorization: 'Bearer ' + process.env.HABITA_NOTIFICATION_TOKEN },
})
console.log('HTTP', response.status, await response.json())
process.exitCode = response.ok ? 0 : 1
JS
unset HABITA_NOTIFICATION_TOKEN
```

## Dominio y Google Search Console

- En **Vercel → Domains**, comprueba que `www.habitavalor.es` es el nombre principal y que `habitavalor.es` redirige a él. El código aplica redirecciones permanentes conservando la ruta y los parámetros desde el dominio sin www y desde los dominios de producción de Vercel. Verifica los tres hosts después de desplegar.
- Cada página pública usa una canónica única en `https://www.habitavalor.es`, con sus propios metadatos y Open Graph. Los datos estructurados describen la organización, los servicios y los artículos.
- El sitemap enumera la portada, los servicios y el blog. Aviso legal, Privacidad y Cookies son accesibles desde el pie de página y llevan `noindex`. Durante la preparación, la web y las vistas previas bloquean el rastreo y disponen del sitemap para revisión técnica.

1. En Search Console selecciona **Añadir propiedad → Dominio**. Escribe `habitavalor.es`, sin esquema ni `www`. [Abrir Search Console](https://search.google.com/search-console/)
2. Copia el valor `google-site-verification=…`. En **DonDominio → habitavalor.es → DNS / Zona DNS → Añadir registro**, crea un registro **TXT** para la raíz del dominio. Usa `@` si el panel lo representa así. Guarda el registro con los demás TXT existentes.
3. Vuelve a Search Console y pulsa **Verificar**. Si aún no se ha propagado, espera y vuelve a comprobar.
4. Cuando la indexación esté habilitada, abre **Sitemaps**, añade `https://www.habitavalor.es/sitemap.xml` y comprueba su lectura. [Abrir robots.txt](https://www.habitavalor.es/robots.txt)
5. En **Inspección de URL**, pega la portada y las páginas de servicio prioritarias. Comprueba la URL en tiempo real y pulsa **Solicitar indexación**. Google decide cuándo rastrear e indexar cada página.
6. En **Rendimiento → Resultados de búsqueda**, revisa clics, impresiones, CTR y posición. Usa **Consultas** para búsquedas y **Páginas** para URLs. Puedes filtrar por fechas, dispositivos y país.
7. En **Indexación → Páginas**, revisa exclusiones, errores 404, redirecciones y avisos de canónicas. Usa **Inspección de URL** para comparar la canónica declarada y la elegida por Google. Consulta el informe **Métricas web principales** cuando haya datos de campo.

[Verificación de propiedad en Search Console](https://support.google.com/webmasters/answer/9008080) · [Gestión de sitemaps](https://support.google.com/webmasters/answer/7451001)

## Google Analytics 4 y Google Ads

1. En GA4, crea un **flujo de datos Web** para `https://www.habitavalor.es`. Copia el ID de medición a `NEXT_PUBLIC_GA4_ID`. El sitio registra la primera visita y los cambios de página, con origen, referente y parámetros de campaña admitidos. Revisa la medición mejorada y desactiva el envío automático de vistas por cambios de historial y las interacciones automáticas de formulario para evitar solapamientos con los eventos de la web.
2. En Google Ads, dentro de **Objetivos → Conversiones**, crea una acción de sitio web para una **solicitud recibida** y márcala como **Principal**. Crea dos acciones **Secundarias** para **clic en WhatsApp** y **clic en teléfono**. En la configuración de etiqueta, copia el ID `AW-…` y cada etiqueta en la variable correspondiente. Si importas una acción desde GA4, evita contar esa misma acción mediante una etiqueta directa en paralelo.
3. Tras completar y aprobar el texto de cookies y desplegar las variables, comprueba los eventos con **DebugView** o **Tiempo real** de GA4 y con **Tag Assistant**. Prueba los estados sin elegir, solo necesarias, medición, publicidad y retirada del consentimiento.
4. Marca `generate_lead` como evento clave en GA4. Los eventos `lead_form_start`, `whatsapp_click`, `phone_click`, `email_click` y `calculator_interaction` miden interacciones. Los clics son indicadores de intención. El evento de solicitud se dispara después de recibir el `201` del formulario.

La web carga la etiqueta de Google después del consentimiento correspondiente y mantiene separadas medición y publicidad. La preferencia se cambia en el pie de página. Los eventos llevan el nombre de la acción y las vistas, el contexto de navegación. Los datos introducidos en la solicitud permanecen fuera del sistema de medición.

## Preparación legal y activación

Los textos de privacidad y cookies están publicados. El titular, el NIF y el domicilio salen de `HABITA_LEGAL_OPERATOR`, `HABITA_LEGAL_TAX_ID` y `HABITA_LEGAL_ADDRESS` de **Production**. El borrador usa `hola@habitavalor.es` como contacto de privacidad y fija hasta seis meses desde la recepción para las solicitudes que no terminen en contratación.

Antes de abrir la captación, confirma que la actividad está regularizada y revisa [los textos en configuración](src/config/legal.ts), incluidas las regiones de tratamiento y las garantías de tus proveedores. Para cumplir el plazo, revisa las solicitudes sin contratación por `created_at` y gestiona su supresión al vencer los seis meses en Supabase y en las copias del correo que contienen sus datos. La revisión de vencimientos se gestiona de forma manual.

La captación pública requiere los datos del titular completos y `policies.approved=true`. Para probar en privado o pausar la captación, cambia `HABITA_CAPTURE_MODE` a `test` o `closed` respectivamente y vuelve a desplegar. La indexación tiene su propio ajuste, `HABITA_INDEXING_ENABLED`.

## Comprobaciones de esta versión

- Compilación de producción, TypeScript y ESLint.
- Revisión local del sitemap, robots, canónicas, Open Graph y redirecciones de los hosts alternativos. La salida con bloqueo de indexación se comprueba durante la fase de preparación.
- Chromium móvil y escritorio. Enlaces de correo, teléfono y WhatsApp con el texto indicado, navegación, calculadora y carga de imágenes. Revisión automática de accesibilidad en la portada, el blog, una página de servicio y un artículo.
- Precarga local de Manrope y Playfair Display, fuentes de reserva ajustadas y comprobación de estabilidad visual en escritorio y varios anchos móviles. Los resultados son de laboratorio.
- Ambos SQL aplicados a PostgreSQL local. Prueba del flujo contra esa base de datos y un servidor SMTP local con autenticación, TLS implícito y STARTTLS. Se comprobó el doble correo, un rechazo SMTP, la conservación de la solicitud, el reintento y la idempotencia.
- Prueba del formulario en navegador con datos ficticios. Comprobación local de consentimiento, retirada, cambios de página y eventos de GA4 y Ads con Google interceptado. Revisión del HTML y los recursos públicos contra los valores secretos disponibles.
- La validación de entrega a través de DonDominio desde Vercel, la aplicación de la migración nueva en Supabase remoto y las comprobaciones en las cuentas reales de Google quedan pendientes de la configuración de cada servicio.
