import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';
import logoImg from './assets/logo.svg';

function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { id: 1, label: 'Comment ça marche', url: '#comment-ca-marche' },
    { id: 2, label: 'Fonctionnalités', url: '#fonctionnalites' },
    { id: 3, label: 'Devenir Yoober', url: '#devenir-yoober' },
    { id: 4, label: 'FAQ', url: '#faq' },
  ];

  return (
    <header className="header">
      <a href="/" className="logo">
        <img src={logoImg} alt="Logo Yoobilo" className="logo-icon" />
      </a>

      <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Navigation principale">
        <ul className="nav-list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.url} className="nav-link" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className="btn-download">
        Télécharger l'app
      </button>

      <button
        type="button"
        className="burger"
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

export default Header;
