import { CreditCard, MapPin, Tag } from 'lucide-react';
import './Hero.css';

import tel1 from './assets/tel1.webp';
import tel2 from './assets/tel2.webp';
import tel3 from './assets/tel3.webp';

function Hero() {
  const avantages = [
    { id: 1, icone: <CreditCard size={18} color="#15803d" />, texte: "Paiement Wave & Orange Money" },
    { id: 2, icone: <MapPin size={18} color="#15803d" />, texte: "Suivi en temps réel" },
    { id: 3, icone: <Tag size={18} color="#15803d" />, texte: "Prix transparents" }
  ];
  
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Vos courses au supermarché, livrées chez vous.</h1>
        <p>
          Commandez vos produits chez Auchan, Carrefour et d'autres enseignes. 
          Un Yoober fait vos courses et vous livre, avec des prix transparents et un suivi en direct.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Télécharger l'application →</button>
          <button className="btn-secondary">Voir comment ça marche</button>
        </div>

        <div className="hero-features">
          {avantages.map((avantage) => (
            <div key={avantage.id} className="hero-feature">
              <span className="hero-feature-icon">{avantage.icone}</span>
              <span className="hero-feature-text">{avantage.texte}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-right">
        <div className="phones-container">
          <img src={tel1} alt="Écran 1" className="phone-img phone-left" />
          <img src={tel2} alt="Écran 2" className="phone-img phone-center" />
          <img src={tel3} alt="Écran 3" className="phone-img phone-right" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
