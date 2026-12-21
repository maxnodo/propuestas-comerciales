# Crea tu Revo · La Revolución Burger

[Abrir Crea tu Revo](https://maxnodo.github.io/propuestas-comerciales/la-revolucion/) · [Portfolio de Nodo Studio](https://maxnodo.github.io/propuestas-comerciales/)

Propuesta de Nodo Studio para Madrid. La demo simula un pedido para recoger y conserva el carrito en el navegador. No envía datos al restaurante ni gestiona pagos.

## Probar la experiencia

Abrí la carpeta desde un servidor HTTP. Por ejemplo, desde el directorio del portfolio ejecutá `python3 -m http.server 3000 --bind 127.0.0.1` y abrí [la demo](http://127.0.0.1:3000/la-revolucion/).

1. La base muestra el brioche y la ternera por 10,90 €. Tocá cheddar, bacon, tomate y lechuga. El total debe ser 13,60 €.
2. Sumá pepinillo y salsa Revolución. La primera ración de ambos está incluida. Quitá el bacon con el signo menos. Las capas superiores se recolocan y el importe baja a 11,90 €.
3. Tocá «Añadir al pedido». Al caer el pan superior aparecen la confirmación y las acciones para continuar.
4. En «Ver pedido», modificá la cantidad, editá la composición o eliminá una unidad. Elegí uno de los dos locales y pulsá «Simular pedido» para ver los tres estados.
5. Probá «De la casa». Las cuatro recetas tienen precio propio. El armado personalizado se conserva al volver a «Ingredientes» o «Salsas y pan».

## Criterios de producto

La [web](https://larevolucion.es/) deriva a dos tiendas con recorridos distintos. La [ficha de Cheeseburger](https://larevolucion.last.shop/es/c/burgers/p/cheeseburger) permite retirar sin descuento el cheddar, la cebolla picada, el pepinillo y la salsa Revolución. El constructor invierte el recorrido y deja elegir desde el principio las capas incluidas. El importe visible cambia con los extras.

- Se aplican como referencia los importes de Príncipe de Asturias, 5 a ambos puntos de recogida. Falta validar que [San Bernardo, 85](https://la-revolucion-burger.square.site/) tenga las mismas condiciones.
- La demo admite cuatro extras y siete salsas adicionales. Los topes por ingrediente y la incompatibilidad de la carne extra con la base veggie son decisiones de la demo. Se puede combinar el medallón de legumbres con otros ingredientes, entre ellos bacon.
- Las cuatro especialidades siguen los nombres y precios de la carta. Champiñones y cebolla a la plancha solo están en sus recetas. No se asignaron importes sueltos. El pollo y el huevo del [reel](https://www.instagram.com/reel/DfXdWklj-rP/) no figuraban en la carta consultada.
- «Pan sin gluten» reproduce la opción comercial y utiliza la misma representación visual del brioche. La demo no certifica alérgenos, preparación ni ausencia de contaminación cruzada.

## Recursos y publicación

Los ingredientes son recreaciones fotográficas generadas para la propuesta. Cada uno tiene un WebP transparente propio en `assets/food`. La pizarra se renderizó en Blender. Las imágenes de portada son capturas de la composición. El emblema procede de la [tienda oficial](https://larevolucion.last.shop/es/). El logotipo horizontal es un trazado manual del rótulo de la otra tienda. DM Sans y Bowlby One SC se distribuyen con las licencias OFL en `assets/fonts`. La pieza no incorpora fragmentos del reel.

El directorio contiene la compilación estática con rutas relativas. El proyecto fuente independiente incluye la escena, scripts, fuentes documentales y Dockerfile. Antes de aceptar pedidos reales, hay que validar identidad, imágenes, precios, disponibilidad, combinaciones y operación con la marca.
