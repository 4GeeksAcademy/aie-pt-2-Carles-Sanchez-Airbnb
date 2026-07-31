# Contexto del Proyecto

- **Objetivo:** Frontend de una plataforma de alquiler vacacional.
- Diseñado por un desarrollador frontend senior.
- Diseño de las vistas por componentes reutilizables.
- Implementacion **mobile-first** para viewports de 375px y adaptar a escritorio a partir de 768px.
- **Proyecto con Next.js 16 con Typescript, Tailwind CSS y App Router**
- NO usuar librerias de componentes preconstruidas (ni shadcn, ni MUI, ni Ant Design, ni Chakra).
- Organización por carpetas: "/app" para rutas, "/components" para las piezas de UI reutilizables, "/types" para interfaces de TypeScript.
- El usuario de esta pagina sera enfocado a gente joven o adulta que quiere salir a viajar y esta tanteando opciones.

# Contexto de la Tarea

## Vistas del Proyecto

### 1. Página de Inicio (Home) "/"
- Barra de navegación superior: logo, campo de búsqueda e iconos de menú de usuario.
- El campo de búsqueda debe usar "useState" para guardar el texto escrito y filtrar las tarjetas visibles en tiempo real mientras el usuario escribe.
    - La lista de tarjetas es el estado local - actualizala en cada pulsación.
- Implementar fila horizontal de filtros por categoria debajo del navbar (icono+etiqueta: Playa, Mansiones, Tendencias, etc.). 
    - Usar "useState" para guardar la categoria activa y resaltarla.
- Implementar una cuadricula responsiva de tarjetas de alojamiento.
    - Deben mostrar: placeholder de foto, titulo, precio por noche y valoracion con estrellas.
- Usar "useEffect" para simular la carga de datos.
    - Empezar con una lista vacia.
    - Poner estado de carga a "true".
    - Tras un "setTimeout" de 1 segundo, asigna los datos y marca carga como "false".
    - Mostrar indicador de carga mientras no esten disponibles.
- La cuadricula debe mostrarse en una sola columna en movil y expandirse a varias en escritorio.

- Referencia visual Mobile: media/Mobile Inicio Airbnb.png
- Referencia visual Desktop: media/Desktop Inicio Airbnb.png 

### 2. Página del Catálogo (resultados de búsqueda) "/catalogo"
- Cabecera de resultados:
    - Numero de resultados
    - Control de ordenacion (ascendente/descendente por precio)
    - Usar "useState" para guardar el orden seleccionado y reordenar las tarjetas mostradas en consecuencia.
- Reutilizar el componente de tarjetas de alojamiento de la pagina de inicio.
- Añade una area de mapa a la derecha de la lista de tarjetas (escritorio) o debajo de las tarjetas (movil).
    - Mostrar placeholder con estilo (por defecto), recuadro gris que ponga "Mapa".

- Referencia visual Mobile: media/Mobile Catalogo Airbnb.png
- Referencia visual Desktop: media/Desktop Catalogo Airbnb.png

### 3. Vista de detalle de una habitación "/rooms/[id]"
- Usar "useEffect" para cargar los datos de la habitacion cuando el componente se monta, usando el id de la URL.
    - Simular la carga con un setTimeout
    - Mostar un etado de carga mientras los datos no esten disponibles.
- Implementar la galeria de fotos en la parte superior.
    - Usar "useState" para guardar el indice de la foto actualmente visible.
    - Añadir botones de "Anterior/Siguiente" para navegar por un array de placeholders de fotos.
- Implementar la cabecera del alojamiento: 
    - titulo
    - valoracion con estrellas
    - numero de reseñas
    - ubicacion
- Implementar fila de informacion del anfitrion: placeholder del avatar, nombre del anfitrion y años como anfitrion.
- Implementar seccion de servicions (amenities): cuadricula de pares icono + etiqueta
- Implementar tarjeta de reserva:
    - precio por noche
    - contador de huespedes (usar "useState" para aumentar/reducir numero de huespedes dentro de rango max/min)
    - Boton de CTA.

- Referencia visual Mobile: media/Mobile Habitacion Airbnb.png
- Referencia visual Desktop: media/Desktop Habitacion Airbnb.png

## Navegación
- La navegacion entre paginas debe funcionar sin recargar el navegador.
- Al hacer clic en una tarjeta de alojamiento en Home o Catalogo, debe navegar a la pagina de detalle.
- Usar el componente "<Link>" de Next.js para toda la navegacion entre paginas.
- Incluir un boton de "Volver" o un "breadcrumb" en la pagina de detalle que regrese al Catalogo.

# Contexto de Salida

- Debe ser mobile-first. Diseñar primero viewport 375px
- A partir de 768px adaptar a escritorio.
- La navegación entre las tres páginas debe funcionar sin recargar el navegador.
- Cada componente vive en su propio archivo dentro de "/components", archivos individuales y con una unica responsabilidad.
- Ningun componente supera las ~80 lineas de JSX + logica.
- Todos los componentes estan definidos como "const" (componentes funcionales). Sin componente de clase.