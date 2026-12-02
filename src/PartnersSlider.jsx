import React from 'react';
import bringmeLogo from './assets/bringme.jfif';
import briocheLogo from './assets/briocheDoree.png';
import erevanLogo from './assets/erevan.png';
import auchanLogo from './assets/Auchan.jfif';
import carrefourLogo from './assets/carrefour.png';
import sakanalLogo from './assets/sakanal.jfif';

const PARTNERS = [
  { id: 1, name: 'Bring me', logo: bringmeLogo },
  { id: 2, name: 'La Brioche Dorée', logo: briocheLogo },
  { id: 3, name: 'EREVAN', logo: erevanLogo },
  { id: 4, name: 'Auchan', logo: auchanLogo },
  { id: 5, name: 'Carrefour Sénégal', logo: carrefourLogo },
  { id: 6, name: 'Sakanal', logo: sakanalLogo },
];

const PartnersSlider = () => {
  return (
    <section className="partners-section">
            <style>{`
        .partners-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #FCF7EE;
          border-top: 1px solid #EBE4D5; /* Fine ligne de séparation comme sur la maquette */
          padding: 40px 0 48px; /* Espacement haut et bas équilibré */
          text-align: center;
          overflow: hidden;
        }
        .partners-title {
          font-size: 13px;
          font-weight: 700;
          color: #102c1a;
          margin: 0 0 32px;
        }
        .partners-marquee {
          display: flex;
          overflow: hidden;
          user-select: none;
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
        .partners-group {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-around;
          min-width: 100%;
          gap: 56px;
          padding-right: 56px;
          animation: marqueeScroll 22s linear infinite;
        }
        .partners-marquee:hover .partners-group {
          animation-play-state: paused;
        }
        .partner-logo-item {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .partner-logo-item img {
          height: 54px;
          max-width: 160px;
          width: auto;
          object-fit: contain;
          display: block;
          mix-blend-mode: multiply;
        }
        @keyframes marqueeScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
      `}</style>


      <p className="partners-title">Nos partenaires</p>
      
      <div className="partners-marquee">
        <div className="partners-group">
          {PARTNERS.map((partner) => (
            <div key={partner.id} className="partner-logo-item">
              <img src={partner.logo} alt={partner.name} />
            </div>
          ))}
        </div>

        <div className="partners-group" aria-hidden="true">
          {PARTNERS.map((partner) => (
            <div key={`clone-${partner.id}`} className="partner-logo-item">
              <img src={partner.logo} alt={partner.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSlider;
