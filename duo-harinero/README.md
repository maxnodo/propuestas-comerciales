# El Dúo Harinero 2.0

[Abrir la demo de Nodo Studio](https://maxnodo.github.io/propuestas-comerciales/duo-harinero/)

Propuesta interactiva de demostración. Para probarla en local se puede abrir index.html o servir la carpeta con `python3 -m http.server 3000` y visitar [la portada](http://localhost:3000/). No requiere instalación de dependencias.

## Una prueba rápida

1. Abrí el botón de Madrid en la portada. Seleccioná Pastelería, Frío y Día a día. Aplicá y compará con Lluvia. La sección Inspiración pasa del chocolate fundido a los brownies.
2. Cambiá la campaña a Navidad, San Valentín o Semana Santa. La campaña define la portada y los tres primeros productos. El tiempo completa la recomendación. Las flechas permiten cambiar de sector.
3. En el catálogo buscá «harina dúo» o «30255». Usá el corazón para guardar favoritos y el signo más para sumar envases. En Mi pedido podés ajustar cantidades y descargar una lista de texto.
4. En Formación probá 450 unidades de 70 g de harina panificable. Para 31,5 kg se necesitan dos sacos de 25 kg.

## Alcance

- La configuración inicial simula sol y 25 °C en Madrid. «Ahora» consulta [Open-Meteo](https://open-meteo.com/) al aplicar, usando coordenadas fijas de Madrid. Si no hay datos recientes, el panel permite elegir un escenario manual. Se agrupan las condiciones en lluvia, frío y tiempo templado o cálido. No se pide ubicación.
- El catálogo combina 236 referencias recuperadas de páginas archivadas de la tienda y una ficha de pistacho Fabbri con imagen de archivo. Los nombres se han normalizado y las categorías, recomendaciones y propuestas de formación son orientativas. La calculadora incluye nueve formatos.
- La lista de prueba, la última lista descargada y los favoritos se guardan en el navegador. No se tramitan pedidos, pagos ni inscripciones. No hay información en vivo de precios ni stock. Los enlaces de contacto abren el teléfono o correo del dispositivo.
- Las imágenes y tipografías son locales. El archivo fuentes.json identifica material del sitio original, fotografías ilustrativas de Unsplash y fuentes de Google Fonts con sus licencias en assets. Las referencias sin foto se muestran con iconos. Antes del lanzamiento comercial, confirmar con la marca el uso de imágenes, el catálogo, las formaciones y los datos comerciales.
