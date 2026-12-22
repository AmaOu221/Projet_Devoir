import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films, { filmsDepart } from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState(filmsDepart);
  const [favoris, setFavoris] = useState([]);

  function ajouterFilm(nouveauFilm) {
    setFilms([...films, nouveauFilm]);
  }

  function ajouterFavori(id) {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((filmId) => filmId !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  }

  function supprimerFilm(id) {
    const position = films.findIndex((film) => film.id === id);
    if (position !== -1) {
      setFilms([...films.slice(0, position), ...films.slice(position + 1)]);
    }
    setFavoris(favoris.filter((filmId) => filmId !== id));
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil films={films} />} />
        <Route path="/films" element={<Films films={films} ajouterFavori={ajouterFavori} supprimerFilm={supprimerFilm} favoris={favoris} />} />
        <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
        <Route path="/favoris" element={<Favoris films={films} favoris={favoris} ajouterFavori={ajouterFavori} supprimerFilm={supprimerFilm} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
