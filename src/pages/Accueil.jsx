import { Link } from "react-router-dom";

export default function Accueil({ total }) {
  return (
    <div className="text-center py-5">
      <h1 className="fw-bold">Bienvenue sur CINÉ+</h1>
      <p className="lead text-secondary">Votre petite application de gestion de films.</p>
      <p>Nombre de films dans la collection : <strong>{total}</strong></p>
      <Link to="/films" className="btn btn-primary">Voir les films</Link>
    </div>
  );
}
