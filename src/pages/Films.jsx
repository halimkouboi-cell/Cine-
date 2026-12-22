import { useState } from "react";
import ListeFilms from "../components/ListeFilms.jsx";

export default function Films({ films, ...actions }) {
  const [recherche, setRecherche] = useState("");
  const resultats = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Liste des films</h2>
        <span className="text-secondary">{resultats.length} film(s)</span>
      </div>
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        {recherche && (
          <button className="btn btn-outline-secondary" onClick={() => setRecherche("")}>Effacer</button>
        )}
      </div>
      {resultats.length === 0 ? (
        <p className="alert alert-info">Aucun film trouvé.</p>
      ) : (
        <ListeFilms films={resultats} {...actions} />
      )}
    </>
  );
}
