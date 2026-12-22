import { Link } from "react-router-dom";
import FilmCard from "../components/FilmCard";

function Favoris({ films, favoris, onToggleFavori, onSupprimer }) {
  const filmsFavoris = films.filter((f) => favoris.includes(f.id));

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>

      {filmsFavoris.length === 0 ? (
        <p className="text-secondary">
          Vous n'avez pas encore de favori. <Link to="/films">Voir les films</Link>
        </p>
      ) : (
        <div className="row g-4">
          {filmsFavoris.map((film) => (
            <div className="col-12 col-sm-6 col-lg-3" key={film.id}>
              <FilmCard
                film={film}
                estFavori={true}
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
export default Favoris;