# Habita Valor

Web en español para preparar viviendas antes de vender en Madrid. Incluye cuatro simulaciones visuales interactivas, una calculadora orientativa y un formulario en dos pasos con persistencia en Supabase.

## Desarrollo local

Requiere Node.js 22.12 o posterior. El archivo `.nvmrc` selecciona Node.js 24.

```sh
npm ci
npm run dev
```

Abre `http://localhost:3000`. La web funciona sin credenciales. Mientras falte la configuración del formulario, la página lo indica y el endpoint responde con un error de disponibilidad para solicitudes válidas.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Configurar Supabase

1. Reutiliza el proyecto de Supabase que ya tienes configurado. En **SQL Editor**, ejecuta una vez [supabase/001_leads.sql](supabase/001_leads.sql). La migración añade las tablas `public.leads` y `public.habita_lead_limits` y la función `public.submit_habita_lead`.
2. Usa la URL existente en `NEXT_PUBLIC_SUPABASE_URL`. Para dirigir la captación a otro proyecto, configura `HABITA_SUPABASE_URL`, que tiene prioridad. Añade `HABITA_SUPABASE_SERVER_KEY` con la clave privada `sb_secret_…` o `service_role` del proyecto seleccionado. La clave pública anterior permite acceder a las operaciones públicas de Supabase. El formulario requiere la clave privada para llamar a la función restringida. Mantén esa clave en el servidor y fuera del repositorio.
3. La aplicación deriva una clave de limitación a partir de la clave privada. Si quieres conservar la misma clave de limitación al rotar las credenciales de Supabase, configura `HABITA_RATE_LIMIT_SECRET` con `openssl rand -hex 32`. Reinicia el servidor tras cambiar las variables o vuelve a compilar si usas una build de producción.

El endpoint `POST /api/leads` normaliza y valida los datos, aplica un límite de tamaño y usa un campo trampa y una clave de idempotencia. La función SQL comprueba el identificador de solicitud y aplica un límite de cinco altas en quince minutos por huella HMAC de IP. En Vercel se usa el encabezado verificado por la plataforma. Fuera de Vercel, las peticiones sin IP de confianza comparten un mismo límite. El formulario solo muestra la confirmación después de que Supabase confirme la escritura o verifique un reintento idéntico.

Las tablas tienen RLS y los roles públicos carecen de permisos. La función también está restringida al rol de servidor. Desde **Table Editor → leads** puedes consultar las solicitudes autenticándote en el panel autorizado de Supabase. Se crean con estado `new`. Desde el panel puedes actualizarlas a `contacted` o `closed` y gestionar su supresión de acuerdo con la política de privacidad definitiva. Antes de activar la captación, define los accesos del equipo, el plazo de conservación y la limpieza periódica de las huellas de control.

```sql
delete from public.habita_lead_limits
where window_started_at < now() - interval '1 day';
```

## Marca, contacto y contenidos

- Edita [src/config/site.ts](src/config/site.ts) para cambiar nombre, logotipo, zona, correo, teléfono, WhatsApp, redes y datos legales. Para el logotipo, guarda el archivo en `public/` y cambia `site.logo` a la ruta pública. Introduce el WhatsApp con prefijo internacional. Los enlaces de contacto se muestran cuando tienen datos.
- Edita [src/config/content.ts](src/config/content.ts) para actualizar servicios, proceso, descripciones de estancias y preguntas frecuentes. Los titulares y textos de presentación se encuentran en [src/components/sections.tsx](src/components/sections.tsx).
- Las fotografías de `public/images/` son simulaciones generadas para esta web. Cada «después» se creó editando la imagen correspondiente del «antes». Para sustituirlas, usa fotografías autorizadas de la misma estancia, tomadas desde el mismo lugar, con un encuadre y dimensiones iguales. Mantén los nombres `<estancia>-antes.webp` y `<estancia>-despues.webp`, o cambia la configuración y las referencias de las secciones. Actualiza los textos alternativos y los pies según la procedencia de las nuevas imágenes.

## Vercel y SEO

1. Importa el repositorio en Vercel. Selecciona el framework **Next.js**, el directorio raíz del repositorio y Node.js 24.
2. Conserva `NEXT_PUBLIC_SUPABASE_URL` y configura `HABITA_SUPABASE_SERVER_KEY` en los entornos de Vercel que deban recibir solicitudes. Usa un proyecto de pruebas para los entornos de vista previa donde pruebes el envío.
3. En **Production**, establece `NEXT_PUBLIC_SITE_URL` en el dominio final, incluido `https://`. Esto habilita la URL canónica, el sitemap y la indexación. Las compilaciones sin dominio están configuradas para impedir la indexación. Los borradores legales llevan `noindex`.
4. Despliega y comprueba el sitio con el dominio definitivo. Envía una solicitud de prueba identificada como tal y verifica su fila desde el panel de Supabase.

## Analítica y publicación

[analytics.ts](src/lib/analytics.ts) emite eventos del navegador para las llamadas al estudio, inicio y éxito del formulario, WhatsApp, calculadora y comparadores. Las cargas carecen de datos del formulario. Si se incorpora una plataforma de medición, conecta el evento `habita:conversion` después de aplicar el consentimiento que corresponda. La aplicación no carga scripts de medición ni etiquetas publicitarias.

Antes de publicar, completa los datos reales del titular y responsable de tratamiento, NIF/CIF, domicilio, contacto de privacidad, teléfono, correo y WhatsApp. Revisa con los responsables los textos de `/aviso-legal`, `/privacidad` y `/cookies`, su plazo de conservación y la configuración de los encargados de tratamiento. Retira después la indicación de borrador de las páginas legales. Comprueba el dominio, la persistencia del formulario y la configuración de consentimiento si añades etiquetas o cookies no esenciales.
