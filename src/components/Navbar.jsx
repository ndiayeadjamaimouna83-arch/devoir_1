
import { Link } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container d-flex gap-4">
        <Link to="/" className="navbar-brand fw-bold">
          CINÉ+
        </Link>

        <Link to="/" className="nav-link text-white">
          Accueil
        </Link>

        <Link to="/films" className="nav-link text-white">
          Films
        </Link>

        <Link to="/ajouter" className="nav-link text-white">
          Ajouter un film
        </Link>

        <Link to="/favoris" className="nav-link text-white">
          Favoris ({nombreFavoris})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
