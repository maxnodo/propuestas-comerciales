# Nodo Studio · Contexto para continuar en Codex

Esta guía se aplica al repositorio público [maxnodo/propuestas-comerciales](https://github.com/maxnodo/propuestas-comerciales). Resume las decisiones de diseño, desarrollo y publicación que conviene conservar entre sesiones. Trabajá en español, con explicaciones breves y ejemplos concretos.

## Al retomar el proyecto

1. Revisá `git status -sb`, el último commit, el [README general](README.md) y el [índice](index.html). Antes de editar una marca, leé la guía de su carpeta. Respetá los cambios locales que ya existan.
2. Si el usuario solo pide recuperar el contexto, resumí lo que encontraste y el estado de publicación. Si pide una tarea concreta, continuá con ella.
3. El [portfolio de propuestas](https://maxnodo.github.io/propuestas-comerciales/) reúne cinco demos publicadas y verificadas en móvil y escritorio. Cada una tiene un enlace permanente que se puede copiar por separado.
4. La colección es la base para las próximas propuestas. Las versiones anteriores de [Doña Luz](https://maxnodo.github.io/donaluz-rooftop-demo/) y [MÖOI](https://maxnodo.github.io/mooi-madrid-mvp/) siguen en repositorios independientes. Los cambios aquí no se sincronizan con ellas.

## Qué buscamos demostrar

Nodo Studio prepara versiones 2.0 de webs de potenciales clientes. El objetivo es que cada negocio pueda probar, desde el móvil, cómo una recomendación relevante ayuda a tomar una decisión. En una terraza puede ser qué pedir al atardecer. En un obrador puede ser cuántos envases comprar para una campaña.

Mantené la identidad de cada marca. Priorizá fotos propias, tipografía legible, un recorrido corto y una acción concreta. Cuando cambie el escenario, revisá que la imagen, el texto, la recomendación y el destino del botón sean coherentes. Usá las demos como referencia de funcionamiento y adaptá el diseño al negocio.

## Proyectos y pruebas de referencia

### [Pizza & Gatos](https://maxnodo.github.io/propuestas-comerciales/pizza-y-gatos/)

- La [guía](pizza-y-gatos/README.md) documenta la carta seleccionada y el configurador de Last.app. El constructor de Three.js y la aplicación Vite se mantienen en el proyecto fuente independiente. Al actualizar, generá la versión estática con `npm run portable` y copiá el contenido de `dist/`, conservando la guía.
- Probá giro, inclinación, separación de capas y cambio de ingredientes. La pizza inicial cuesta 14,80 €. Con «Reiniciar» vuelve a la base de 11,00 €. Revisá la Carbonara, el cambio de precio al editar y la simulación de recogida.
- Las recetas de carta tienen un importe fijo. Al cambiar los ingredientes se aplica la tarifa personalizada. La demo simula pedidos y no se conecta a Last.app.

### [La Revolución Burger](https://maxnodo.github.io/propuestas-comerciales/la-revolucion/)

- El [constructor](la-revolucion/) funciona como aplicación estática. La [guía](la-revolucion/README.md) explica los precios, el material gráfico y las pruebas.
- Mantené las fuentes Vite y la escena de Blender en el proyecto de trabajo. Generá el sitio con `npm run build` y copiá el contenido de `dist/` a `la-revolucion/`, conservando el README y revisando los archivos generados obsoletos. No edites a mano los archivos minificados.
- Probá cheddar, bacon, tomate y lechuga. El total debe ser 13,60 €. Añadí la burger y revisá la miniatura, edición, local y seguimiento simulado. Las referencias de precio proceden de la carta y configurador de Príncipe de Asturias.

### [El Dúo Harinero 2.1](https://maxnodo.github.io/propuestas-comerciales/duo-harinero/)

- [Guía](duo-harinero/README.md) · [Lógica](duo-harinero/app.js) · [Catálogo](duo-harinero/catalogo.js) · [Estilos](duo-harinero/estilo.css) · [Fuentes de imágenes](duo-harinero/fuentes.json).
- La web original es [duoharinero.com](https://duoharinero.com/). La verificación de acceso limitó el análisis inicial. Se recuperaron el logo, la foto de amasado y otros recursos de archivo. Las fotografías ilustrativas completan los sectores sin material propio.
- El botón de Madrid combina panadería, pastelería, heladería y hostelería con sol, calor, frío o lluvia y cuatro campañas. Son 64 combinaciones. En «Día a día» manda el clima. En Navidad, San Valentín y Semana Santa la campaña define la portada y los tres primeros productos, y el clima completa la selección.
- Probá **Pastelería → Día a día → Frío** y después **Lluvia**. La recomendación pasa de chocolate fundido a brownies. «Ahora» consulta el tiempo al aplicar la selección.
- El catálogo combina 1.931 fichas y variantes con acceso independiente a 6.300 enlaces del [índice de tienda](duo-harinero/tienda.js). Las colecciones se solapan. Confirmá códigos, formatos e imágenes antes de un lanzamiento comercial.
- El [asistente](duo-harinero/asistente.js) interpreta texto y dictado opcional. Probá «100 kg de harina panificable y 2 cajas de cacao IRCA» y comprobá 102 kg. El [pedido](duo-harinero/pedidos.js) y las listas se guardan en el navegador. El botón de WhatsApp prepara una consulta sin destinatario ni envío automático.
- Buscá 01206 y 1206 y compará con 11202, una referencia con dos resultados distintos. En Formación, 450 unidades de 70 g de harina panificable requieren dos sacos de 25 kg. Los estilos de catálogo y chat están en [pedidos.css](duo-harinero/pedidos.css).

### [Doña Luz Rooftop](https://maxnodo.github.io/propuestas-comerciales/dona-luz/)

- [Guía](dona-luz/README.md) · [Escenas y reloj](dona-luz/terraza.js) · [Estilos](dona-luz/terraza.css) · [Origen de las fotos](dona-luz/origenes.json).
- «La última luz de Madrid» combina tarde, atardecer y noche con sol, calor, lluvia o frío. En «Ahora» intervienen la hora de Madrid, la salida y puesta del sol y la previsión meteorológica.
- Probá **Atardecer + Sol → Ver propuesta**. La carta debe destacar el Mojito Doña Luz y los tacos de langostinos. Con lluvia se propone otra fecha para disfrutar de la terraza. Verificá también la cuenta atrás y el paso a la noche.

### [MÖOI Petit · Alcalá 105](https://maxnodo.github.io/propuestas-comerciales/mooi-alcala/)

- [Guía y fuentes de imágenes](mooi-alcala/README.md) · [Horarios y recomendaciones](mooi-alcala/momentos.js) · [Estilos](mooi-alcala/momentos.css) · [Carta](mooi-alcala/index.html).
- «¿Hielo o canela?» combina desayuno, brunch, merienda y cierre con sol, lluvia o frío. Cambiá de horario y de clima. Al abrir la carta desde la recomendación, el producto sugerido debe aparecer primero. Comprobá también la propuesta de próxima apertura al cierre.
- El logotipo proviene del S3 de Otronodo. Se usaron fotos oficiales de MÖOI Madrid y se conservaron el brownie y el banana bread con ilustraciones SVG creadas para la demo.

## Cómo preparar la próxima propuesta

1. Analizá primero la web original, la oferta, el público, el recorrido móvil y las oportunidades de mejora comercial. Distinguí lo comprobado de las hipótesis. Si una verificación de acceso impide revisar una página, indicá qué quedó pendiente.
2. Recuperá recursos autorizados de la marca y guardá copias locales en `assets/`. Documentá procedencia, licencias y sustituciones. Verificá las imágenes en la publicación para evitar enlaces rotos o dependencias de servidores ajenos.
3. Creá una carpeta con nombre corto, en minúsculas y con guiones. Incluí `index.html`, estilos, lógica, recursos y un README con pruebas. Usá rutas relativas y respetá las mayúsculas de los archivos. GitHub Pages sirve cada demo bajo `/propuestas-comerciales/<marca>/`.
4. Elegí las variables que tengan sentido para el negocio. Ofrecé controles manuales para mostrar distintos escenarios al instante. Las tres demos de Madrid usan Open-Meteo con coordenadas fijas y sin pedir la ubicación. Si falla la API o los datos están desactualizados, conservá un recorrido manual funcional.
5. Aclarale al visitante qué es una simulación. Las demos actuales no tramitan pedidos, pagos ni reservas. Validá disponibilidad, horarios, precios, derechos de imagen y condiciones de servicios antes de un lanzamiento comercial. El repositorio es público. Mantené fuera claves, conversaciones, contactos privados y material confidencial.
6. Añadí la propuesta al índice y a la tabla del README general. Revisá el título, la descripción, `og:url` y la URL absoluta de `og:image` para compartir por WhatsApp. Conservá los enlaces existentes. El índice carga fuentes desde `duo-harinero/assets/` y fotos de cada carpeta.
7. Si el usuario pide un mensaje de presentación, redactá un WhatsApp breve con el enlace individual, una ventaja concreta y uno o dos pasos para probarla.

## Continuar en Windows

Con Git instalado, para obtener una copia nueva desde PowerShell ejecutá lo siguiente.

```powershell
git clone https://github.com/maxnodo/propuestas-comerciales.git
cd propuestas-comerciales
```

Abrí esa carpeta como proyecto en Codex. Si ya tenés una copia, revisá su estado y actualizá `main` con `git pull --ff-only origin main` cuando la rama esté limpia y estés en `main`.

Las demos son estáticas. Con Python instalado, desde la raíz ejecutá `py -m http.server 3000 --bind 127.0.0.1` y abrí [la portada local](http://127.0.0.1:3000/). Si usás el comando `python`, sustituí `py` por `python`. Para probar los botones de copiar enlaces públicos, usá la portada publicada. En local copian la dirección local.

## Verificar y publicar

- Probá la portada y las rutas directas en móvil y escritorio. Como referencia, usá 390 y 1440 píxeles de ancho. Comprobá navegación, imágenes, tipografías, botones, escenarios manuales, modo «Ahora», comportamiento sin datos y ausencia de errores en consola. Revisá también que cada botón de copiar apunte a su propia demo.
- La rama de trabajo es `main`. **GitHub Pages publica la raíz de `gh-pages`** en este repositorio. La referencia a `main` en la guía histórica de Doña Luz corresponde al proyecto anterior. Conservá `.nojekyll`.
- Cuando se solicite publicar, comprobá el remoto y los cambios, guardá el trabajo en un commit de `main` y revisá la diferencia con `origin/gh-pages`. Si las ramas admiten avance directo, `git push origin main main:gh-pages` actualiza ambas. Si divergen, revisá las diferencias y preservá los cambios remotos.
- Esperá a que termine el despliegue de Pages. Abrí las URL públicas sin parámetros y comprobá que muestran la versión nueva con los recursos correctos. Entregá el enlace individual listo para compartir e indicá cualquier limitación pendiente.
- Actualizá esta guía cuando cambien las rutas, decisiones de diseño, flujo de publicación o proyectos de referencia.
