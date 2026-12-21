# Doña Luz · La última luz de Madrid

Versión de prueba de las recomendaciones por tiempo y hora. Para verla en local, ejecuta `python3 -m http.server 3000` desde la carpeta descomprimida y abre [la portada](http://localhost:3000/).

## Probar las propuestas

La portada empieza con sol al atardecer. Los controles de hora y clima funcionan por separado. Tarde, Atardecer y Noche se combinan con Sol (Despejado de noche), Calor, Lluvia o Frío. El enlace «Ver propuesta» y la sugerencia de la tarjeta abren la pestaña «Nuestra propuesta» con el plato y la bebida de la carta. Con lluvia se propone elegir otra fecha para la terraza.

| Escena | Hora de la demo en Madrid | Ejemplo |
| --- | --- | --- |
| Tarde | 18:15 | Con calor, ensalada de fresas y limonada Berrylush |
| Atardecer | 20:14 | Con sol, Mojito Doña Luz y tacos de langostinos |
| Noche | 21:30 | Con frío, tacos al pastor y Cocolicius sin alcohol |

La puesta de sol de la demo es a las 20:42. Al atardecer la cuenta atrás empieza en 28 minutos. Con precipitaciones se muestra el reloj. El paso a Noche conserva el clima elegido.

## Tiempo de Madrid

«Ahora» consulta [Open-Meteo](https://open-meteo.com/) cada 15 minutos. Usa las coordenadas fijas de Montera 10 y la zona Europe/Madrid sin solicitar la ubicación del visitante. El reloj del dispositivo y la salida y puesta de sol de Madrid determinan la franja. Durante el día se propone un plan de tarde y en los 90 minutos previos al ocaso se pasa al atardecer. Después del ocaso y antes del amanecer se propone un plan de noche. Las franjas orientan el tipo de propuesta, independientemente de los horarios de apertura.

Las precipitaciones tienen prioridad. En tiempo seco, el modo Frío se activa por debajo de 16 °C y Calor desde 28 °C. Entre ambos se distinguen los días soleados de los templados o nublados. Si faltan datos o tienen más de 90 minutos, vuelve la demo con un aviso. Antes de un uso comercial hay que verificar los términos de la API y las autorizaciones de las imágenes y marcas.

El calendario, las plazas y el chat son simulaciones. No se envían reservas ni mensajes. La carta conserva precios de la demo. Conviene validarlos antes de publicar.

## Archivos

- `terraza.js` contiene las escenas, textos, iconos, consulta del tiempo y reloj.
- `terraza.css` contiene las transiciones y la composición adaptable.
- `index.html` mantiene la navegación, carta y demás secciones de la demo de partida, con un flujo reducido para consultar horarios.
- `assets/` contiene las 17 imágenes del proyecto recuperadas de donaluzmadrid.com. El archivo `origenes.json` relaciona las direcciones originales con las rutas locales.
- `fonts/`, `vendor/` y `support.js` permiten servir la interfaz sin depender de un CDN externo. Se incluyen las licencias de las fuentes y bibliotecas.

GitHub Pages sirve la raíz de la rama `main`.
