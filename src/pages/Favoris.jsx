import FilmList from "../components/FilmList";

function Favoris({ films, favoris, ajouterFavori, supprimerFilm }) {
  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  return (
    <div className="container mt-4">
      <h2>Mes films favoris</h2>
      {filmsFavoris.length === 0 ? (
        <p>Vous n'avez pas encore de films favoris.</p>
      ) : (
        <FilmList
          films={filmsFavoris}
          ajouterFavori={ajouterFavori}
          supprimerFilm={supprimerFilm}
          favoris={favoris}
        />
      )}
    </div>
  );
}

export default Favoris;
