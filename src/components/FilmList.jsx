import FilmCard from "./FilmCard";

function FilmList({ films, ajouterFavori, supprimerFilm, favoris }) {
  return (
    <div className="row">
      {films.map((film) => (
        <div className="col-md-4 mb-4" key={film.id}>
          <FilmCard
            film={film}
            ajouterFavori={ajouterFavori}
            supprimerFilm={supprimerFilm}
            estFavori={favoris.includes(film.id)}
          />
        </div>
      ))}
    </div>
  );
}

export default FilmList;
