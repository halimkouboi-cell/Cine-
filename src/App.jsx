import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import filmsInitiaux from "./data/films.js";
import Navbar from "./components/Navbar.jsx";
import Accueil from "./pages/Accueil.jsx";
import Films from "./pages/Films.jsx";
import Ajouter from "./pages/Ajouter.jsx";
import Favoris from "./pages/Favoris.jsx";

export default function App() {
  // Les données sont ici pour être partagées entre toutes les pages
  const [films, setFilms] = useState(filmsInitiaux);
  const [favoris, setFavoris] = useState([]); // liste des id favoris

  const ajouterFilm = (film) =>
    setFilms([...films, { ...film, id: Date.now() }]);

  const basculerFavori = (id) =>
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
    );

  const supprimerFilm = (id) => {
    const index = films.findIndex((film) => film.id === id);
    setFilms([...films.slice(0, index), ...films.slice(index + 1)]);
    setFavoris(favoris.filter((f) => f !== id));
  };

  const actions = { favoris, basculerFavori, supprimerFilm };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Accueil total={films.length} />} />
          <Route path="/films" element={<Films films={films} {...actions} />} />
          <Route path="/ajouter" element={<Ajouter ajouterFilm={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={films} {...actions} />} />
        </Routes>
      </main>
      <footer className="text-center text-secondary small py-3 border-top">
        CINÉ+ — Exercice de pratique React JS
      </footer>
    </div>
  );
}
