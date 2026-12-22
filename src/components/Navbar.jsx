import { Link, useLocation } from "react-router-dom";

const liens = [
  { to: "/", texte: "Accueil" },
  { to: "/films", texte: "Films" },
  { to: "/ajouter", texte: "Ajouter" },
  { to: "/favoris", texte: "Favoris" },
];

export default function Navbar({ nbFavoris }) {
  const { pathname } = useLocation();

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold text-warning" to="/">CINÉ+</Link>
        <div className="navbar-nav flex-row gap-3">
          {liens.map((lien) => (
            <Link
              key={lien.to}
              to={lien.to}
              className={`nav-link ${pathname === lien.to ? "text-warning fw-semibold" : ""}`}
            >
              {lien.texte}
              {lien.to === "/favoris" && (
                <span className="badge text-bg-warning ms-1">{nbFavoris}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
