# Práctica 7: Aplicación Web de Películas con React, Vite, React Router, GitHub y Netlify

## Integrantes
* **Alumno:** Omar Torres Hernández (Código: 218767619) — *Modalidad Individual*
* **Profesor:** Mtro. Zeus Cobián
* **Institución:** Universidad de Guadalajara — Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI)
* **Carrera:** Ingeniería Informática | **Calendario:** 2026-B

## Objetivo
Desarrollar una aplicación web SPA en React utilizando Vite como entorno de desarrollo, que consuma información de una API externa de películas (TMDB), muestre un listado y el detalle de cada película mediante enrutamiento dinámico, y sea versionada en GitHub y publicada en Netlify.

## Tecnologías utilizadas
* **React 19**
* **Vite**
* **React Router DOM**
* **CSS3** (CSS Grid y Flexbox)
* **API de TMDB (The Movie Database)**
* **Git & GitHub**
* **Netlify**

## Estructura general del proyecto
```text
practica7-react-peliculas/
├── public/
│   ├── _redirects
│   └── logo-cucei.png
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieGrid.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   └── MovieDetails.jsx
│   ├── routers/
│   │   └── AppRouter.jsx
│   ├── services/
│   │   └── httpClient.js
│   ├── utils/
│   │   └── getMovieImg.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
└── package.json