# Nexus Bookstore

Nexus Bookstore es una aplicación web de e-commerce dedicada a la venta de libros. Esta aplicación permite a los usuarios buscar libros, filtrarlos por diferentes criterios, y gestionar un carrito de compras para facilitar la compra de sus libros favoritos.

## Estructura del Proyecto

El proyecto está organizado en varias carpetas y archivos, cada uno con una función específica:

- **src/app/components**: Contiene los componentes de la aplicación, incluyendo:
  - **landing**: Página de inicio de la aplicación.
  - **search**: Componente para buscar libros con filtros.
  - **cart**: Componente que muestra los libros seleccionados por el usuario.
  - **book-item**: Representa un libro individual.
  - **header**: Cabecera de la aplicación con enlaces de navegación.
  - **footer**: Pie de página con información de contacto.

- **src/app/services**: Contiene los servicios que manejan la lógica de negocio, como la obtención de datos de libros y la gestión del carrito de compras.

- **src/app/models**: Define la estructura de los datos, como la interfaz de un libro.

- **src/app/directives**: Contiene directivas personalizadas para mejorar la interfaz de usuario.

- **src/app/pipes**: Define pipes para filtrar datos en la aplicación.

- **src/environments**: Configuraciones específicas para los entornos de desarrollo y producción.

- **src/assets**: Contiene recursos estáticos como imágenes.

## Instalación

Para instalar las dependencias del proyecto, ejecuta el siguiente comando en la raíz del proyecto:

npm install

## Ejecución

Para iniciar la aplicación en modo de desarrollo, utiliza el siguiente comando:

ng serve

Luego, abre tu navegador y visita `http://localhost:4200` para ver la aplicación en acción.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.