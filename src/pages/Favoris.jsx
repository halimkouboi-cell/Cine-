import ListeFilms from "../components/ListeFilms.jsx";

export default function Favoris({ films, ...actions }) {
  const filmsFavoris = films.filter((film) => actions.favoris.includes(film.id));

  return (
    <>
      <h2 className="mb-3">Mes films favoris</h2>
      {filmsFavoris.length === 0 ? (
        <p className="alert alert-info">Aucun favori. Ajoutez-en depuis la page Films.</p>
      ) : (
        <ListeFilms films={filmsFavoris} {...actions} />
      )}
    </>
  );
}
