---
title: 'Clics de la IA en Search Console: qué mide y cómo leerlo en tu web'
description: 'Desde el 1 de diciembre, Search Console muestra los clics y el CTR que llegan a tu web desde AI Overviews y el modo IA de Google. Qué mide, qué no y cómo usarlo.'
pubDate: 2026-12-07T07:30:00+01:00
category: 'Analítica'
keyword: 'clics de la IA en Search Console'
tags: ['Search Console', 'AI Overviews', 'modo IA', 'analítica', 'GEO', 'CTR']
service: 'analisis-de-datos'
faqs:
  - q: '¿Puedo ver en Search Console cuántas visitas me llegan desde AI Overviews?'
    a: 'Sí. Desde el 1 de diciembre de 2026, el informe de rendimiento de IA generativa de Search Console muestra clics, impresiones y CTR de las funciones de IA de la Búsqueda de Google. AI Overviews y el modo IA aparecen sumados: no se puede saber qué parte viene de cada uno.'
  - q: '¿Por qué no veo las búsquedas concretas que me traen clics desde la IA?'
    a: 'Google no muestra consultas individuales de las funciones de IA por motivos de privacidad. En su lugar está desplegando poco a poco los grupos de consultas, que agrupan las búsquedas por temas, y la cuota de impresiones en IA, que se muestra en tramos del 20 % y solo para grupos con más de 100 impresiones.'
  - q: '¿Incluye este informe las visitas que llegan desde la app de Gemini o ChatGPT?'
    a: 'No. El informe solo cubre las funciones de IA de la Búsqueda de Google. Quedan fuera la app de Gemini, los experimentos de Search Labs y otros productos de Google, y por supuesto asistentes de otras empresas como ChatGPT.'
sources:
  - title: 'Blog de Google: novedades de Search Console y Discover, de Mrinalini Loew (1/12/2026)'
    url: 'https://blog.google/products-and-platforms/products/search/discovery-updates-insights/'
  - title: 'Ayuda de Search Console: Informe de rendimiento de IA generativa (Búsqueda)'
    url: 'https://support.google.com/webmasters/answer/16984139'
  - title: 'Search Engine Roundtable: Google Search Console Generative AI Click, Query & Impression Share Data (1/12/2026)'
    url: 'https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html'
  - title: 'Saül Sánchez: CTR de AI Overviews, Search Console ya muestra clics'
    url: 'https://www.saulsanchez.agency/search-console-clics-ctr-ai-overviews-ai-mode/'
---

Desde el **1 de diciembre de 2026**, Google Search Console te dice por fin **cuántos clics llegan a tu web desde AI Overviews y el modo IA de Google**, y con qué porcentaje de clics (CTR). Hasta ahora solo veías cuántas veces aparecías en esas respuestas, no si alguien entraba. Es el dato que muchas pymes llevaban meses pidiendo para saber si el trabajo de posicionamiento en IA sirve de algo. Te cuento qué mide exactamente, qué se queda fuera y cómo leerlo sin sacar conclusiones equivocadas.

## ¿Qué ha cambiado exactamente en Search Console?

En junio Google estrenó el **informe de rendimiento de IA generativa**, pero solo con impresiones. Según su centro de ayuda, el 31 de agosto ya estaba disponible en todas las propiedades del mundo. Lo nuevo de esta semana es esto:

| Novedad | Qué te dice | Disponibilidad |
|---|---|---|
| **Clics y CTR** de las funciones de IA | Cuántas personas entran en tu web desde una respuesta de IA de Google y qué porcentaje de las veces que apareces | Para sitios de todo el mundo desde el 1 de diciembre |
| **Grupos de consultas** | Las búsquedas que te muestran en la IA, agrupadas por temas | Despliegue gradual durante las próximas semanas |
| **Cuota de impresiones en IA** | En qué porcentaje de las respuestas de IA de un tema aparece al menos un enlace a tu web | En tramos del 20 % y solo en grupos con más de 100 impresiones |
| **Panel de web, redes y vídeo** | Rendimiento conjunto de tu web y tus perfiles sociales y de vídeo en la Búsqueda | Despliegue gradual |

También hay un informe equivalente para **Discover**, por si tu web aparece en ese feed del móvil.

## ¿Qué cuenta Google como un clic de la IA?

Las definiciones del centro de ayuda de Search Console son sencillas:

- **Impresión:** cada vez que se muestra un enlace a tu web dentro de una función de IA generativa de la Búsqueda.
- **Clic:** cada vez que alguien hace clic desde una de esas funciones y llega a tu web.
- **CTR:** clics divididos entre impresiones.

Puedes ver los datos por **página, país, fecha y dispositivo**, y filtrar entre búsquedas de texto y búsquedas **multimodales**, que son las que se hacen con una imagen (Google Lens, Rodea para buscar o subiendo una foto).

## ¿Qué no te va a decir este informe?

Aquí está la letra pequeña, y conviene tenerla clara antes de sacar conclusiones:

- **AI Overviews y modo IA van juntos.** No sabrás cuántos clics vienen de cada uno.
- **No hay consultas individuales.** Google dice que no puede mostrarlas cumpliendo sus estándares de privacidad. Tendrás los grupos de consultas por temas cuando lleguen a tu cuenta.
- **No incluye la app de Gemini** ni los experimentos de Search Labs. Y, lógicamente, tampoco ChatGPT, Perplexity ni otros asistentes.
- **Las cifras de Google no traen metodología.** Google afirma que, entre los sitios que reciben impresiones diarias en las funciones de IA, el **50 %** tiene un CTR más alto en ellas que en la Búsqueda en general, y que **casi un tercio** de los clics desde la IA van a webs que el usuario no había visitado desde la Búsqueda en el último año. Son datos agregados de la propia Google: úsalos como contexto, no como referencia para tu web.
- **Los datos de los primeros días son irregulares.** Barry Schwartz, de Search Engine Roundtable, comentó el mismo 1 de diciembre que las cifras de clics y CTR iban «por todas partes». Lo normal en un despliegue nuevo.

Si tu web es pequeña, es posible que el informe no aparezca. Según la ayuda de Google, suele deberse a que la propiedad no tiene suficientes impresiones en funciones de IA, o a que está excluida de ellas.

## ¿Cómo lo reviso en mi web paso a paso?

Te propongo una revisión de 20 minutos que puedes hacer hoy mismo:

1. **Entra en Search Console → Rendimiento** y abre el informe de IA generativa de la Búsqueda. Activa clics, impresiones y CTR encima del gráfico.
2. **Ve a la pestaña de páginas** y ordénala por clics. Apunta las cinco páginas que más visitas reciben desde la IA.
3. **Ordena después por impresiones** y busca páginas con muchas impresiones y casi ningún clic. Esas son las que la IA usa como fuente pero no generan visita.
4. **Haz una captura con fecha y exporta los datos.** Así podrás comparar dentro de un mes, cuando el despliegue se haya asentado.
5. **Cruza los clics con tu analítica** (Google Analytics o la herramienta que uses). Un clic en Search Console no es un contacto ni una venta: mira qué hacen esas visitas una vez dentro.

Un detalle: si en noviembre ya mirabas este informe, recuerda que Google avisó de un fallo que redujo las impresiones entre el 9 y el 11 de noviembre. No compares contra esos días.

## ¿Qué hago con lo que encuentre?

Lo útil no es el número en sí, sino **qué páginas funcionan y por qué**. La propia Google recomienda en su guía buscar las páginas con CTR alto y analizar su contenido, y usar la comparación de fechas para distinguir las que reciben tráfico constante de las que tienen picos puntuales.

| Lo que ves | Qué significa probablemente | Qué hacer |
|---|---|---|
| Muchos clics y CTR alto | La IA te cita y tu enlace resulta interesante | Mantén la página actualizada y úsala como modelo para otras |
| Muchas impresiones, pocos clics | La IA usa tu información, pero la respuesta ya resuelve la duda | Añade algo que solo encuentren entrando: precios orientativos, ejemplos reales, una herramienta, un caso práctico |
| Clics que llegan pero no convierten | La visita entra y no encuentra el siguiente paso | Revisa la llamada a la acción y la prueba de confianza de esa página |
| Ninguna presencia en IA | Google no te considera fuente para esos temas | Trabaja primero el SEO y la claridad del contenido; la IA se apoya en los mismos sistemas de calidad |

Este último punto es importante. Danny Sullivan, de Google, insistió en que las funciones de IA se construyen sobre los sistemas de clasificación y calidad de la Búsqueda, así que **las recomendaciones de SEO de siempre siguen valiendo**. Si quieres ver qué cambia y qué no, lo explico en [qué es el GEO y cómo conseguir que la IA recomiende tu negocio](/blog/que-es-el-geo-posicionamiento-en-ia).

Y si ves muchas impresiones y pocos clics, no lo tomes como un fracaso: es el escenario de las búsquedas sin clic, donde lo que cuenta es convertir bien a quien sí entra. Te dejo las claves en [cómo diseñar una web que convierta en la era de las búsquedas sin clic](/blog/busquedas-sin-clic-web-que-convierte).

## ¿Por qué importa esto para una pyme?

Porque hasta ahora el posicionamiento en IA se medía casi a ciegas: preguntabas a ChatGPT o a Google si te mencionaban y anotabas el resultado a mano. Con este informe tienes, al menos para Google, un dato oficial de **cuánto tráfico real te trae la IA y a qué páginas**. Eso te permite decidir dónde invertir tu tiempo con datos y no con intuiciones.

Eso sí, no lo leas en solitario. Junto con el [análisis de la core update de noviembre](/blog/core-update-google-noviembre-2026) que publiqué la semana pasada, ahora tienes dos piezas del mismo puzle: cómo te ve Google en los resultados clásicos y cómo te ve en sus respuestas de IA.

## Tu tarea para esta semana

Abre hoy Search Console, entra en el informe de IA generativa y apunta en una hoja tres cosas: tus cinco páginas con más clics desde la IA, tus cinco páginas con más impresiones y menos clics, y la fecha. Repite la misma revisión el lunes 11 de enero. Si una página tiene muchas impresiones y casi ningún clic, mejórala primero: añádele un dato propio, un ejemplo o una llamada a la acción clara que dé un motivo para entrar.
