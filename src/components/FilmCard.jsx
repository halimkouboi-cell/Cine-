export default function FilmCard({ film, estFavori, basculerFavori, supprimerFilm }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={film.image}
        alt={`Affiche de ${film.titre}`}
        className="card-img-top object-fit-cover"
        style={{ aspectRatio: "3 / 4" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fs-6 fw-bold">{film.titre}</h5>
        <p className="text-secondary small mb-1">{film.realisateur}</p>
        <p className="small mb-1">{film.annee} · {film.genre}</p>
        <p className="small">
          <i className="bi bi-star-fill text-warning me-1"></i>{film.note}/10
        </p>
        <div className="d-flex flex-wrap gap-2 justify-content-between mt-auto">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => basculerFavori(film.id)}>
            <i className={`bi ${estFavori ? "bi-heart-fill text-danger" : "bi-heart"} me-1`}></i>
            Favori
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => supprimerFilm(film.id)}>
            <i className="bi bi-trash me-1"></i>Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
