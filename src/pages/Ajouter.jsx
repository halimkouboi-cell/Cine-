import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Champ from "../components/Champ.jsx";

const vide = { titre: "", realisateur: "", annee: "", genre: "", note: "", image: "" };
const genres = ["Action", "Aventure", "Comédie", "Drame", "Horreur", "Romance", "Science-fiction"];

export default function Ajouter({ ajouterFilm }) {
  const [form, setForm] = useState(vide);
  const navigate = useNavigate();

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const valider = (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    ajouterFilm({ ...form, annee: Number(form.annee), note: Number(form.note) });
    setForm(vide);
    navigate("/films");
  };

  const props = (name) => ({ name, value: form[name], onChange: changer });

  return (
    <div className="mx-auto" style={{ maxWidth: 600 }}>
      <h2 className="mb-3">Ajouter un film</h2>
      <form className="card card-body shadow-sm row g-3 flex-row m-0" onSubmit={valider}>
        <Champ label="Titre" {...props("titre")} />
        <Champ label="Réalisateur" {...props("realisateur")} />
        <Champ label="Année" type="number" min="1888" max="2100" largeur="col-6" {...props("annee")} />
        <Champ label="Note sur 10" type="number" min="0" max="10" step="0.1" largeur="col-6" {...props("note")} />
        <div className="col-12">
          <label className="form-label" htmlFor="genre">Genre *</label>
          <select id="genre" className="form-select" required {...props("genre")}>
            <option value="">Choisir un genre</option>
            {genres.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <Champ label="URL de l'affiche" type="url" placeholder="https://..." {...props("image")} />
        <div className="col-12 d-flex gap-2">
          <button type="submit" className="btn btn-primary">Enregistrer</button>
          <button type="button" className="btn btn-secondary" onClick={() => setForm(vide)}>Réinitialiser</button>
        </div>
      </form>
    </div>
  );
}
