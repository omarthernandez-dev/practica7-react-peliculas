# Práctica 7: Aplicación Web de Películas con React, Vite, React Router, GitHub y Netlify

## 1. Nombre del proyecto
**Práctica 7: Aplicación Web de Películas con React, Vite, React Router, GitHub y Netlify** (`practica7-react-peliculas`)

## 2. Integrantes del equipo
* **Alumno:** Omar Torres Hernández (Código: 218767619) — *Modalidad Individual*
* **Profesor:** Mtro. Zeus Cobián
* **Institución:** Universidad de Guadalajara — Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI)
* **Carrera:** Ingeniería Informática | **Calendario:** 2026-B

## 3. Objetivo
Desarrollar una aplicación web SPA en React utilizando Vite como entorno de desarrollo, que consuma información de una API externa de películas (TMDB), muestre un listado y el detalle de cada película mediante enrutamiento dinámico, y sea versionada en GitHub y publicada en Netlify.

## 4. Tecnologías utilizadas
* **React 19:** Biblioteca para la construcción de interfaces de usuario basadas en componentes funcionales y *hooks* (`useState`, `useEffect`).
* **Vite:** Entorno de desarrollo rápido y empaquetador para producción (`npm run build`).
* **React Router DOM:** Gestión declarativa de rutas del lado del cliente (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`).
* **CSS3:** Estilos responsivos mediante CSS Grid y Flexbox.
* **API de TMDB (The Movie Database):** Servicio REST externo para consultar el catálogo y detalles de películas en español (`es-MX`).
* **Git & GitHub:** Control de versiones distribuido e historial de commits documentados.
* **Netlify:** Alojamiento web y despliegue continuo con soporte para SPA (`_redirects`) y variables de entorno.

## 5. Estructura general del proyecto
```text
practica7-react-peliculas/
├── public/
│   ├── _redirects          # Regla de reescritura para rutas SPA en Netlify
│   └── logo-cucei.png      # Escudo institucional de CUCEI
├── src/
│   ├── components/
│   │   ├── Footer.jsx      # Pie de página institucional con escudo y datos académicos
│   │   ├── MovieCard.jsx   # Tarjeta individual con póster, título y enlace al detalle
│   │   └── MovieGrid.jsx   # Cuadrícula que consulta y renderiza el listado de películas
│   ├── pages/
│   │   ├── LandingPage.jsx # Vista principal del catálogo (/)
│   │   └── MovieDetails.jsx# Vista de detalle individual (/movies/:movieId)
│   ├── routers/
│   │   └── AppRouter.jsx   # Configuración central de rutas y estructura base
│   ├── services/
│   │   └── httpClient.js   # Cliente HTTP fetch con autenticación mediante variable de entorno
│   ├── utils/
│   │   └── getMovieImg.js  # Helper para construir las URLs de imágenes de TMDB
│   ├── App.jsx             # Componente raíz de la aplicación
│   ├── index.css           # Estilos globales, cuadrícula responsiva, detalle y footer
│   └── main.jsx            # Punto de entrada de React en el DOM
├── .env                    # Variable de entorno local (ignorada por Git)
├── .gitignore              # Exclusión de node_modules, dist y archivos .env
├── index.html              # Plantilla HTML principal
└── package.json            # Dependencias y scripts de compilación
```

## 6. Instalación y ejecución local
1. Clonar el repositorio desde GitHub:
   ```bash
   git clone [https://github.com/omarthernandez-dev/practica7-react-peliculas.git](https://github.com/omarthernandez-dev/practica7-react-peliculas.git)
   cd practica7-react-peliculas
   ```
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Crear un archivo `.env` en la raíz del proyecto y agregar la clave de API de TMDB:
   ```env
   VITE_TMDB_API_KEY=TU_API_KEY_DE_TMDB
   ```
4. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
5. Abrir en el navegador la dirección `http://localhost:5173`.

## 7. Rutas utilizadas
* **`/` (Ruta raíz):** Renderiza el componente `LandingPage`, mostrando la cuadrícula principal con las películas obtenidas desde TMDB.
* **`/movies/:movieId` (Ruta dinámica):** Renderiza el componente `MovieDetails`, leyendo el parámetro `movieId` mediante `useParams()` para consultar y desplegar la información específica de la película seleccionada.

## 8. API utilizada
Se utiliza la API REST v3 de **The Movie Database (TMDB)** (`https://api.themoviedb.org/3`) configurada en español (`language=es-MX`):
* `GET /discover/movie` — Obtiene el listado inicial de películas con su identificador (`id`), título (`title`) y póster (`poster_path`).
* `GET /movie/{movieId}` — Obtiene los detalles completos de una película específica: póster (`w500`), título, lista de géneros (`genres`) y sinopsis (`overview`).

## 9. Descripción de funcionamiento
1. **Carga inicial del catálogo (`/`):** Al abrir la aplicación, `MovieGrid` ejecuta una petición asíncrona a través de `httpClient.js` utilizando la variable `VITE_TMDB_API_KEY` y almacena los resultados en su estado mediante `useState` y `useEffect`.
2. **Renderizado de tarjetas:** Cada película se muestra mediante el componente `MovieCard`, que construye la ruta de su póster con `getMovieImg.js` y genera un enlace dinámico hacia `/movies/:movieId`.
3. **Navegación hacia el detalle (`/movies/:movieId`):** Al seleccionar cualquier película, React Router cambia la vista sin recargar la página y `MovieDetails` consulta los datos específicos de esa película, mostrando su póster en alta resolución, título, géneros, sinopsis y un botón para regresar al catálogo.
4. **Pie de página institucional:** En todas las rutas se mantiene visible el componente `Footer` con el escudo de CUCEI y los datos académicos correspondientes al ciclo 2026-B.

## 10. Link del repositorio
* **GitHub:** https://github.com/omarthernandez-dev/practica7-react-peliculas

## 11. Link del despliegue en Netlify
* **Aplicación en producción:** https://practica7sixseven.netlify.app

## 12. Conclusiones
El desarrollo de esta práctica permitió consolidar los fundamentos del desarrollo moderno de aplicaciones web con React y Vite. Mediante la modularización en componentes reutilizables (`MovieCard`, `MovieGrid`, `Footer`), el manejo de estado y ciclo de vida con *hooks* (`useState`, `useEffect`) y el enrutamiento SPA con React Router DOM, se logró una navegación fluida sin recargas de página. Asimismo, la protección de credenciales con variables de entorno (`.env`), el control de versiones en GitHub y el despliegue continuo en Netlify con reglas `_redirects` permitieron completar un flujo de trabajo profesional de principio a fin.