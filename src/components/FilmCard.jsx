function FilmCard({ film, estFavori, onToggleFavori, onSupprimer }) {
   
  return (
    <div className="card h-100 shadow-sm">
      {film.image ? (
        <img
          src={film.image}
          alt={film.titre}
          className="card-img-top"
          style={{ height: 230, objectFit: "cover" }}
        />
        ) : (
        <div
          className="bg-light d-flex align-items-center justify-content-center text-center fw-bold fs-3 p-3"
          style={{ height: 230 }}
        >
          {film.titre}
        </div>
      )}
      <div className="card-body">
        <h5 className="card-title fw-bold">{film.titre}</h5>
        <p className="text-secondary small mb-1">{film.realisateur}</p>
        <p className="small mb-1">
          {film.annee} · {film.genre}
        </p>
        <p className="mb-0">
          <i className="bi bi-star-fill text-warning"></i> {film.note}/10
        </p>
      </div>

      <div className="card-footer bg-white border-0 d-flex justify-content-between pb-3">
        <button
          className={"btn btn-sm " + (estFavori ? "btn-outline-danger" : "btn-outline-secondary")}
          onClick={() => onToggleFavori(film.id)}
        >
          <i className={"bi " + (estFavori ? "bi-heart-fill text-danger" : "bi-heart")}></i> Favori
        </button>
        <button className="btn btn-sm btn-danger" onClick={() => onSupprimer(film.id)}>
          <i className="bi bi-trash"></i> Supprimer
        </button>
      </div>
    </div>
  );
}
export default FilmCard;









