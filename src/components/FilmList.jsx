import FilmCard from "./FilmCard";
function FilmList({ films, basculerFavori, supprimerFilm }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          basculerFavori={basculerFavori}
          supprimerFilm={supprimerFilm}
        />
      ))}
    </div>
  )
}

export default FilmListe