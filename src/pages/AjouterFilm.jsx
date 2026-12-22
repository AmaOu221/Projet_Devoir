function AjouterFilm({ onAjouter }) {
  function envoyerFormulaire(e) {
    e.preventDefault();

    const donnees = new FormData(e.currentTarget);
    onAjouter({
      id: Date.now(),
      titre: donnees.get("titre"),
      realisateur: donnees.get("realisateur"),
      annee: Number(donnees.get("annee")),
      note: Number(donnees.get("note")),
      genre: donnees.get("genre"),
      image: donnees.get("image") || "https://placehold.co/300x400?text=Affiche"
    });
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="mb-4">Ajouter un film</h2>
          <form className="card card-body shadow-sm" onSubmit={envoyerFormulaire}>
            <div className="mb-3">
              <label htmlFor="titre" className="form-label">Titre *</label>
              <input id="titre" className="form-control" name="titre" required />
            </div>
            <div className="mb-3">
              <label htmlFor="realisateur" className="form-label">Réalisateur *</label>
              <input id="realisateur" className="form-control" name="realisateur" required />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="annee" className="form-label">Année *</label>
                <input
                  id="annee"
                  type="number"
                  min="1888"
                  max="2100"
                  className="form-control"
                  name="annee"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="note" className="form-label">Note sur 10 *</label>
                <input
                  id="note"
                  type="number"
                  min="0"
                  max="10"
                  className="form-control"
                  name="note"
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="genre" className="form-label">Genre *</label>
              <select id="genre" className="form-select" name="genre" required defaultValue="">
                <option value="">Choisir un genre</option>
                <option>Action</option>
                <option>Comédie</option>
                <option>Drame</option>
                <option>Romance</option>
                <option>Science-fiction</option>
                <option>Thriller</option>
                <option>Animation</option>
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="image" className="form-label">URL de l&apos;affiche (facultatif)</label>
              <input
                id="image"
                type="url"
                className="form-control"
                name="image"
                placeholder="https://..."
              />
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" type="submit">Enregistrer</button>
              <button className="btn btn-secondary" type="reset">Réinitialiser</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AjouterFilm;
