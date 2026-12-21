# Pizza & Gatos · Arma tu pizza en 3D

[Abrir la demo en 3D](https://maxnodo.github.io/propuestas-comerciales/pizza-y-gatos/) · [Portfolio de Nodo Studio](https://maxnodo.github.io/propuestas-comerciales/)

Propuesta interactiva de Nodo Studio para Canillejas, Madrid. El cliente puede girar su pizza, inclinarla, separar los ingredientes, comparar recetas y ensayar un pedido para recoger. El carrito vive en el navegador. La demo no transmite datos a la pizzería, no comprueba existencias ni cobra.

## Prueba comercial

1. Abrí el constructor. La pizza de muestra con pepperoni picante, champiñones, aceitunas y albahaca cuesta **14,80 €**. Arrastrá hacia los lados para girar y hacia abajo para ver el borde. Las flechas del teclado también mueven la cámara.
2. Pulsá **Ver capas** y quitá los champiñones. Agregá bacon y observá cómo cae. El precio pasa a 15,00 €. Podés ampliar la escena y volver con Escape.
3. En **Reiniciar**, la masa vuelve a tener tomate y mozzarella por 11,00 €. En **Base**, cambiá a pesto y mozzarella vegana. Desde **Vegetales → Ver más**, sumá rúcula. El nuevo total es 12,00 €. La base vegana es una opción de queso y no certifica que el conjunto sea vegano.
4. En **La carta**, elegí Carbonara por 12,50 €. Añadila al pedido. Modificá la cantidad a dos y editá los ingredientes. Si agregás pepperoni picante, el cálculo personalizado pasa a 14,80 € la unidad y el total queda en 29,60 €.
5. Continuá hasta **Simular pedido**. Las tres etapas aceleradas son ilustrativas. La simulación vacía el carrito. Una recarga antes de ese paso conserva el pedido si el navegador permite almacenamiento local.

## Investigación y alcance

- La [web oficial](https://pizzaygatos.com/) aporta la identidad, el humor del «gato encargado», la harina italiana, las 72 horas de reposo y el punto de recogida en la calle de Etruria, 11. El diseño mantiene la tinta oscura, el rojo #C8201E y las tipografías de la marca. Se incorporó un fondo crema para distinguir los controles de la mesa oscura.
- La [carta](https://pizzaygatos.com/carta/) describe recetas y alérgenos. Esta demo selecciona siete pizzas con foto oficial y precio propio. Incluye Inferno, Margherita, Carbonara, BBQ, Campera, Ainhoa & Ava y Napolitana. El orégano de la Napolitana figura solo en la descripción. No se simulan las demás familias de producto, cupones, reparto ni medias pizzas.
- En la [tienda](https://pedidos.pizzaygatos.com/), la ficha [Arma tu pizza](https://pedidos.pizzaygatos.com/c/disena-tu-pizza/p/arma-tu-pizza) muestra 9,00 € de partida y dos selecciones obligatorias. Se presenta directamente el importe con ambas opciones elegidas. Hay seis salsas a 1 €, mozzarella a 1 € o vegana a 1,50 €. Los 12 extras y los 13 vegetales tienen topes independientes de tres. Los extras cuestan 1 € salvo champiñones a 0,80 € y espinaca y rúcula a 0,50 €. El detalle muestra el desglose. Las cantidades visuales son aproximadas.
- Al editar una receta cerrada se pasa a la tarifa de pizza personalizada. Esa transición y las siete recetas destacadas son decisiones de diseño de Nodo Studio. El pedido de prueba no está conectado a Last.app. El catálogo es una captura estática de los precios consultados.
- Del [perfil de Instagram](https://www.instagram.com/pizzaygatos/) se revisaron la información pública y las publicaciones accesibles. De la [referencia de interacción](https://www.instagram.com/brainyron/reel/DgqBw3eTmWe/) se pudo consultar la portada y el texto. No se verificó la secuencia completa. La escena se calcula en el navegador y no incluye material de vídeo.

## Recursos

El [logotipo](https://pizzaygatos.com/img/logo.webp), el [gato](https://pizzaygatos.com/img/gato.webp) y las imágenes de recetas proceden del sitio oficial. Cada foto de assets/carta/ conserva el nombre utilizado en https://pizzaygatos.com/img/platos/. El fondo de pizarra y las 33 texturas alimentarias de assets/food/ son recreaciones fotográficas generadas para visualizar las combinaciones. Las dos opciones de mozzarella italiana comparten textura. La portada es una captura del modelo.

Las fuentes locales Archivo y Bebas Neue se incluyen bajo SIL OFL. Special Elite se incluye bajo Apache 2.0. Las licencias se conservan en assets/fonts/. Antes de un uso comercial hay que confirmar con la marca derechos de imagen, importes, alérgenos, tiempos de preparación y disponibilidad.

## Tecnología

React y TypeScript con Vite y Three.js. La masa tiene una malla radial con perfil de borde irregular. Cada ingrediente tiene volumen, textura, posición y animación propios. La escena se vuelve a dibujar al interactuar. El modo de movimiento reducido desactiva las transiciones. Si WebGL 2 no está disponible, se usa una composición alternativa con profundidad en CSS.

La carpeta compilada se sirve con rutas relativas. Desde el directorio del portfolio se puede ejecutar `python3 -m http.server 3000` y abrir [la demo local](http://127.0.0.1:3000/pizza-y-gatos/). El proyecto editable se mantiene aparte de la compilación. Al volver a generar los archivos, conservá esta guía.
