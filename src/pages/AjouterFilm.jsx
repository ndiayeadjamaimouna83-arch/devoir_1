
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FORMULAIRE_VIDE = {
  titre: "",
  realisateur: "",
  annee: "",
  note: "",
  genre: "",
  image: "",
};

function AjouterFilm({ onAjouter }) {
  const [form, setForm] = useState(FORMULAIRE_VIDE);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((ancien) => ({
      ...ancien,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    onAjouter({
      titre: form.titre.trim(),
      realisateur: form.realisateur.trim(),
      annee: Number(form.annee),
      note: Number(form.note),
      genre: form.genre,
      image: form.image.trim(),
    });

    setForm(FORMULAIRE_VIDE);
    navigate("/films");
  }

  function reinitialiser() {
    setForm(FORMULAIRE_VIDE);
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>

        <form
          className="card card-body shadow-sm"
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label">Titre </label>
            <input
              type="text"
              className="form-control"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Réalisateur </label>
            <input
              type="text"
              className="form-control"
              name="realisateur"
              value={form.realisateur}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année </label>
              <input
                type="number"
                min="1888"
                max="2100"
                className="form-control"
                name="annee"
                value={form.annee}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 </label>
              <input
                type="number"
                min="0"
                max="10"
                className="form-control"
                name="note"
                value={form.note}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Genre </label>
            <select
              className="form-select"
              name="genre"
              value={form.genre}
              onChange={handleChange}
              required
            >
              <option value="">Choisir un genre</option>
              <option value="Action">Action</option>
              <option value="Comédie">Comédie</option>
              <option value="Drame">Drame</option>
              <option value="Romance">Romance</option>
              <option value="Science-fiction">Science-fiction</option>
              <option value="Thriller">Thriller</option>
              <option value="Animation">Animation</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">URL de l'affiche </label>
            <input
              type="url"
              className="form-control"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
              required
            />
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              Enregistrer
            </button>

            <button
              className="btn btn-secondary"
              type="button"
              onClick={reinitialiser}
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AjouterFilm;
