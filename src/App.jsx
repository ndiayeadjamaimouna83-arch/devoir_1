import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const FILMS_INITIAUX = [
  { id: 1, titre: "Wiriwiri", realisateur: "Modou Ndiaye", annee: 2019, genre: "Drama", note: 9, image:  "https://placehold.co/300x400?text=Inception", },
  { id: 2, titre: "Jeux de dame", realisateur: "FATOU Lo", annee: 2021, genre: "Romance", note: 8, image: "https://placehold.co/300x400?text=Titanic", },
  { id: 3, titre: "FAsséma", realisateur: "ADJA Ndiaye", annee: 2025, genre: "Drama", note: 9, image: "https://placehold.co/300x400?text=Dark+Knight" },
  { id: 4, titre: "BABEL", realisateur: "MOUSSA M Seck", annee: 2022, genre: "Action", note: 10, image: "https://placehold.co/300x400?text=Gladiator" },
];

function App() {
  const [films, setFilms] = useState(FILMS_INITIAUX);
  const [favoris, setFavoris] = useState([]); 

  function ajouterFilm(nouveauFilm) {
    setFilms((ancienne) => [...ancienne, { ...nouveauFilm, id: Date.now() }]);
  }

  function supprimerFilm(id) {
    setFilms((ancienne) => ancienne.filter((f) => f.id !== id));
    setFavoris((ancienne) => ancienne.filter((fid) => fid !== id));
  }

  function toggleFavori(id) {
    setFavoris((ancienne) =>
      ancienne.includes(id) ? ancienne.filter((fid) => fid !== id) : [...ancienne, id]
    );
  }

  

  return (
    <BrowserRouter>
    <Navbar nombreFavoris={favoris.length} />


      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil films={films} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
        </Routes>
      </main>

      
    </BrowserRouter>
  );
}
export default App;