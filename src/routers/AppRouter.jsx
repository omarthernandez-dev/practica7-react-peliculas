import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { LandingPage } from "../pages/LandingPage";
import { MovieDetails } from "../pages/MovieDetails";
import { Footer } from "../components/Footer";

export function AppRouter() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <header className="app-header">
          <Link to="/" className="header-link">
            <h1>Catálogo de Películas</h1>
          </Link>
        </header>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}