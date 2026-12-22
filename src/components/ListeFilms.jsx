import FilmCard from "./FilmCard.jsx";

export default function ListeFilms({ films, favoris, basculerFavori, supprimerFilm }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
      {films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard
            film={film}
            estFavori={favoris.includes(film.id)}
            basculerFavori={basculerFavori}
            supprimerFilm={supprimerFilm}
          />
        </div>
      ))}
    </div>
  );
}
