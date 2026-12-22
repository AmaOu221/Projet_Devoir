import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Ciné +</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/films">Films</Link>
          <Link className="nav-link" to="/ajouter">Ajouter</Link>
          <Link className="nav-link" to="/favoris">Favoris (0)</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
