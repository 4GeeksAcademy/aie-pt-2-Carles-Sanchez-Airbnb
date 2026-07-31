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

# Componentes e Interfaces Principales

## Interfaces (types/index.ts)

| Interfaz | Descripción |
|---|---|
| `Accommodation` | Representa un alojamiento completo: id, título, precio por noche, valoración, reseñas, ubicación, anfitrión, fotos, servicios y categoría. |
| `Host` | Datos del anfitrión: nombre, avatar y años como anfitrión. |
| `Amenity` | Servicio ofrecido: icono y etiqueta descriptiva. |
| `Category` | Categoría de filtrado: id, etiqueta e icono. |
| `SortOrder` | Tipo union `"asc" | "desc"` para ordenación por precio. |

## Componentes (components/)

| Componente | Descripción |
|---|---|
| `Navbar` | Barra de navegación superior con logo, campo de búsqueda e iconos de menú de usuario. |
| `SearchBar` | Input de búsqueda con estado local (`useState`) que filtra tarjetas en tiempo real mientras el usuario escribe. |
| `CategoryFilter` | Fila horizontal de filtros por categoría (Playa, Mansiones, Tendencias, etc.) con estado de categoría activa. |
| `AccommodationCard` | Tarjeta individual de alojamiento: placeholder de foto, título, precio por noche y valoración con estrellas. Navega al detalle mediante `Link`. |
| `AccommodationGrid` | Cuadrícula responsiva de tarjetas (1 columna en móvil, varias en escritorio). Muestra mensaje si no hay resultados. |
| `LoadingSpinner` | Indicador de carga animado (spinner + texto "Cargando..."). |
| `CatalogHeader` | Cabecera del catálogo: número de resultados y control de ordenación ascendente/descendente por precio. |
| `MapPlaceholder` | Placeholder visual del mapa (recuadro gris con icono y texto "Mapa"). |
| `PhotoGallery` | Galería de fotos con navegación Anterior/Siguiente usando estado local para el índice actual. |
| `Rating` | Visualización de valoración con estrellas renderizadas y número opcional de reseñas. |
| `HostInfo` | Fila de información del anfitrión: avatar placeholder, nombre y años como anfitrión. |
| `AmenitiesGrid` | Cuadrícula de servicios ofrecidos con pares de icono + etiqueta. |
| `BookingCard` | Tarjeta de reserva: precio por noche, contador de huéspedes (aumentar/reducir con rango) y botón CTA. |
| `Breadcrumb` | Navegación de migas de pan con enlaces para volver entre páginas. |