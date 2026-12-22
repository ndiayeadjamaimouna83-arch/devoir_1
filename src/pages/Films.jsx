import { useState } from "react";
import FilmCard from "../components/FilmCard";

function Films({ films, favoris, onToggleFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((f) =>
    f.titre.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{filmsFiltres.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button className="btn btn-outline-secondary" onClick={() => setRecherche("")}>
          Effacer
        </button>
      </div>

      {filmsFiltres.length === 0 ? (
        <p className="text-secondary">Aucun film ne correspond à votre recherche.</p>
      ) : (
        <div className="row g-4">
          {filmsFiltres.map((film) => (
            <div className="col-12 col-sm-6 col-lg-3" key={film.id}>
              <FilmCard
                film={film}
                estFavori={favoris.includes(film.id)}
                onToggleFavori={onToggleFavori}
                onSupprimer={onSupprimer}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default Films;