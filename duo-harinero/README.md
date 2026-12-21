# El Dúo Harinero 2.1

Propuesta interactiva de Nodo Studio. La vista previa se ejecuta en local y no necesita instalación. Desde la carpeta de la marca, ejecutá `python3 -m http.server 3000 --bind 127.0.0.1` y abrí [la portada](http://127.0.0.1:3000/). Desde la raíz del portfolio, la ruta es [duo-harinero](http://127.0.0.1:3000/duo-harinero/).

[Abrir El Dúo Harinero 2.1 en GitHub Pages](https://maxnodo.github.io/propuestas-comerciales/duo-harinero/)

## Recorrido comercial

1. Abrí **Pedir por chat**. Escribí «100 kg de harina panificable y 2 cajas de cacao IRCA». Revisá la propuesta de 4 sacos de 25 kg y 2 cajas de 1 kg antes de tocar **Añadir todo**.
2. Probá «cambia la harina a 2 sacos» o «quita el cacao». El asistente pide confirmación. El catálogo, el chat y Mi pedido comparten cantidades.
3. En **Mi pedido**, guardá la lista, descargala o revisá **Preparar WhatsApp**. La vista previa no envía nada. Abrir WhatsApp pasa el texto al servicio y deja la elección del destinatario y el envío al usuario. Para probar sin salir de la demo usá **Copiar mensaje**.
4. Vaciá el pedido. En el chat elegí **Repetir pedido** para recuperar la última lista. También podés guardar una compra semanal con nombre y sumar listas al pedido abierto.
5. Tocá el encabezado de contexto del chat. Elegí **Heladería**, **Calor · 35 °C**, **Tarde** y **Día a día**. Probá la selección de helados individuales. En **Pastelería**, alterná **Frío** y **Lluvia** para comparar chocolate fundido con brownies. Una campaña estacional tiene prioridad.
6. Probá `harina 25kg`, `harina 25 kg`, `1206`, `01206`, `30255`, `helado eco` y `11202`. El último código se usa para dos productos distintos. Abrí una ficha para ver su fuente, elegí el formato y guardalo con el corazón.
7. En **Formación** o desde el asistente, elegí harina panificable y calculá 450 unidades de 70 g. Para 31,5 kg se necesitan dos sacos de 25 kg. La calculadora solo incluye envases de peso interpretable.

## Datos y fuentes

- `catalogo.js` contiene 1.931 fichas con variantes. Se combinaron los registros legibles de [Materias primas 2025](https://duoharinero.com/materias-primas/), [Hostelería 2026](https://duoharinero.com/catalogo-hosteleria/), una selección de [Decoración 2023](https://duoharinero.com/21-03decoracion/) y el archivo de la tienda. Se conservaron las referencias impresas, la fuente y la página cuando estaban disponibles. Los identificadores internos permiten separar variantes. Los nombres se normalizaron para facilitar la búsqueda.
- `tienda.js` incluye 6.300 rutas de producto distintas del [índice de la tienda](https://tienda-duoharinero.com/sitemap_index.xml). Pueden solaparse con las fichas anteriores. El nombre corto se deduce de la dirección y el formato se deja pendiente. Se puede añadir una consulta al pedido con la URL de origen. El número de enlaces no equivale a existencias ni a referencias activas.
- `fuentes.json` documenta el origen de las imágenes y tipografías. Las fotos y los tipos de letra se sirven desde `assets/`. Se utilizaron imágenes de la tienda y recursos de los PDF convertidos a WebP. Las imágenes de familia se identifican en la ficha. Las de Decoración se relacionaron por posición en el PDF y requieren revisión. Los artículos sin imagen muestran un icono.
- Las marcas se reconocen a partir de los nombres y menciones de los documentos. Las familias, sectores y recomendaciones son orientativos. Antes de usar este material comercialmente hay que confirmar los derechos de uso de las imágenes, los códigos vigentes, cantidades y formatos con la empresa.

## Implementación y límites

- `app.js` organiza la portada, la formación y 64 combinaciones de cuatro sectores, cuatro escenarios meteorológicos y cuatro campañas. El asistente utiliza la hora de Madrid o una franja simulada. **Ahora** consulta [Open-Meteo](https://open-meteo.com/) para Madrid sin pedir la ubicación. Si falla o los datos tienen más de 90 minutos se mantienen los controles manuales.
- `pedidos.js` gestiona el catálogo, las búsquedas, las fichas y los pedidos. El navegador guarda la cesta, los favoritos y hasta 20 listas bajo `duo21.`. Se usan claves distintas de 2.0 para evitar que una referencia histórica se convierta en otro producto.
- `asistente.js` interpreta frases de pedido mediante reglas locales, con hasta 12 líneas por mensaje. Las unidades se redondean al envase completo superior. Las conversaciones se conservan en memoria durante la sesión de la página. El dictado opcional depende del navegador, de la conexión segura y del permiso de micrófono. El navegador puede usar su servicio de voz. Se muestra la transcripción antes de tramitarla en el chat.
- No hay precios personalizados, comprobación de existencias, pagos, altas en un sistema de gestión ni envío automático. El comercial debe confirmar el presupuesto. Las sugerencias y las listas son una simulación.
