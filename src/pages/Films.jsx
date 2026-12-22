import { useState } from "react";
import FilmList from "../components/FilmList";

export const filmsDepart = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception"
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic"
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar"
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight"
  }
 
];

function Films({ films, ajouterFavori, supprimerFilm, favoris }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="container mt-4">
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
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setRecherche("")}
        >
          Effacer
        </button>
      </div>

      {filmsFiltres.length === 0 && <p>Aucun film trouvé.</p>}
      <FilmList
        films={filmsFiltres}
        ajouterFavori={ajouterFavori}
        supprimerFilm={supprimerFilm}
        favoris={favoris}
      />
    </div>
  );
}

export default Films;
