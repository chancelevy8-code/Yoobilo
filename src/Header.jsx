import './Header.css'; // On importe le fichier de style
import logoImg from './assets/logo.svg'; // On importe le logo
function Header() {
  // 1. Les 4 liens de la maquette stockés dans un tableau
  const navLinks = [
    { id: 1, label: "Comment ça marche", url: "#comment-ca-marche" },
    { id: 2, label: "Fonctionnalités", url: "#fonctionnalites" },
    { id: 3, label: "Devenir Yoober", url: "#devenir-yoober" },
    { id: 4, label: "FAQ", url: "#faq" }
  ];

  return (
    <header className="header">
      {/* Zone 1 : Logo */}
      <a href="/" className="logo">
        <img src={logoImg} alt="Logo Yoobilo" className="logo-icon" />
      </a>

      {/* Zone 2 : Menu généré avec .map() */}
      <nav className="nav">
        <ul className="nav-list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.url} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Zone 3 : Bouton d'action */}
      <button className="btn-download">
        Télécharger l'app
      </button>
    </header>
  );
}

export default Header;
