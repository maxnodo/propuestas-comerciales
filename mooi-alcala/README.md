# MÖOI Petit · ¿Hielo o canela?

[Ver la demo de MÖOI Petit en GitHub Pages](https://maxnodo.github.io/propuestas-comerciales/mooi-alcala/). Esta adaptación se puede probar con `python3 -m http.server 3000` desde la carpeta descomprimida, en [localhost](http://localhost:3000/).

## Probar la portada

La demo empieza con un desayuno al sol. Los botones bajo la portada permiten combinar cada horario con sol a 26 °C, lluvia a 14 °C o frío a 7 °C. Al abrir la carta desde la recomendación, el plato o la bebida sugeridos aparecen primero.

| Escena | Hora de ejemplo | Franja propuesta en Madrid |
| --- | --- | --- |
| Desayuno | 09:30 | 09:00 a 10:59 |
| Brunch | 12:30 | 11:00 a 15:59 |
| Merienda | 17:30 | 16:00 a 20:59 |
| Cierre | 21:30 | 21:00 a 08:59 |

El horario de 9 a 21 procede del prototipo. Las franjas son una propuesta. Desde las 21, «Reservar mesa» propone mañana para dos. De madrugada propone la apertura de ese mismo día. El formulario es local y no consulta ni confirma disponibilidad. La cesta y el chat son simulaciones.

## Modo Ahora

Consulta [Open-Meteo](https://open-meteo.com/) cada 15 minutos para el local (40.4217, -3.68304). La hora se calcula con el reloj del dispositivo en la zona Europe/Madrid. No pide la ubicación del visitante. La lluvia y la nieve tienen prioridad. En tiempo seco se propone algo caliente por debajo de 16 °C y algo fresco a partir de 23 °C. Si faltan datos o tienen más de 90 minutos, vuelve la portada habitual. Pulsa «Ahora» para reintentar o cualquier escenario para volver a la demo.

`momentos.js` contiene las franjas, recomendaciones, imágenes, consulta del tiempo y selector de visita. `momentos.css` contiene la composición y las transiciones. `index.html` y `support.js` incluyen la carta y los componentes de la web. Antes de publicar comercialmente, confirmar los horarios, los productos, los precios de ejemplo, los permisos de uso de las fotos y las condiciones del servicio meteorológico.

## Imágenes

Los archivos de la carpeta `assets` se sirven junto a la web.

- [Logotipo MÖOI Petit](https://img.otronodo.com/mooi/mooi-petit-logo.png) del S3 de Otronodo.
- [Portada y galería del local](https://mooimadrid.es/local/) de MÖOI Madrid.
- [Fotos del obrador y de Jessica Lekerman](https://mooimadrid.es/jessica-lekerman/) de MÖOI Madrid.
- [Bizcocho de limón](https://mooimadrid.es/producto/bizcochos/) y [tarta de zanahoria](https://mooimadrid.es/producto/tartas/) del catálogo de MÖOI Madrid.
- Ilustraciones SVG originales del brownie y del banana bread creadas para esta demo.

Las fotos adicionales proceden de MÖOI Madrid. Se incluyen [iced latte](https://mooimadrid.es/wp-content/uploads/2024/08/IMG_9267-768x1024.jpeg), [tosta](https://mooimadrid.es/wp-content/uploads/2024/08/IMG_8989-768x1024.jpeg), [local](https://mooimadrid.es/wp-content/uploads/2024/08/IMG_8984-768x1024.jpeg), [mesa de desayuno](https://mooimadrid.es/wp-content/uploads/2023/09/IMG_7227-635x1024.jpg), [cheesecake de dulce de leche](https://mooimadrid.es/wp-content/uploads/2023/11/cheescake_dulce_leche-819x1024.jpg) y [cheesecake de frutos rojos](https://mooimadrid.es/wp-content/uploads/2023/09/cheescake-frutos-rojos-2-800x800.jpg). La escena del cacao usa una mesa del local como imagen de ambiente.
