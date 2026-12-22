function FilmCard({ film, ajouterFavori, supprimerFilm, estFavori }) {
  return (
    <div className="card h-100">
      <img
        src={film.image}
        className="card-img-top"
        alt={film.titre}
        style={{ height: "240px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="mb-1">Réalisateur : {film.realisateur}</p>
        <p className="mb-1">Année : {film.annee}</p>
        <p className="mb-1">Genre : {film.genre}</p>
        <p>Note : {film.note}/10</p>
        <button className="btn btn-warning btn-sm me-2" onClick={() => ajouterFavori(film.id)}>
          {estFavori ? "Retirer favori" : "Favori"}
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => supprimerFilm(film.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default FilmCard;
