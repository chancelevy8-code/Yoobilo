import React, { useState } from 'react';
import { Apple } from 'lucide-react';
import clientPhoto from './assets/image.webp';
import yooberPhoto from './assets/image2.webp';
import googlePlayLogo from './assets/googleplay.avif';

const TABS = [
  { id: 'clients', label: 'Pour les clients' },
  { id: 'yoobers', label: 'Pour les Yoobers' },
];

const STEPS_DATA = {
  clients: {
    image: clientPhoto,
    alt: "Client utilisant l'application Yoobilo",
    steps: [
      {
        number: 1,
        title: 'Choisissez vos produits',
        description: 'Parcourez les enseignes près de chez vous et remplissez votre panier.',
      },
      {
        number: 2,
        title: 'Payez en toute sécurité',
        description: 'Réglez avec Wave ou Orange Money. Montant estimé, ajusté après l’achat.',
      },
      {
        number: 3,
        title: 'Un Yoober s’en charge',
        description: 'Un coursier partenaire achète vos produits et gère les indisponibilités.',
      },
      {
        number: 4,
        title: 'Livré chez vous',
        description: 'Suivez votre commande en direct et validez la livraison avec votre code.',
      },
    ],
  },
  yoobers: {
    image: yooberPhoto,
    alt: 'Interface mobile Yoober : courses proposées',
    steps: [
      {
        number: 1,
        title: 'Recevez une course',
        description: 'Acceptez les commandes proposées dans votre zone, au moment qui vous arrange.',
      },
      {
        number: 2,
        title: 'Faites les courses',
        description: 'Achetez les produits avec la carte Yoobilo. Vous n’avancez jamais votre argent.',
      },
      {
        number: 3,
        title: 'Livrez le client',
        description: 'Navigation intégrée, position partagée et preuve de livraison par code.',
      },
      {
        number: 4,
        title: 'Soyez payé',
        description: 'Vos gains sont crédités sur votre wallet après chaque livraison.',
      },
    ],
  },
};

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('clients');
  const currentData = STEPS_DATA[activeTab];

  return (
    <section id="comment-ca-marche" className="bg-[#FCF7EE] text-[#102c1a]">
     <div className="max-w-[1140px] mx-auto py-12 md:py-20 px-6 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 lg:gap-16">
        {/* Colonne gauche */}
        <div className="flex-1 max-w-[540px] w-full">
         <h2 className="text-[30px] md:text-[38px] font-bold text-[#0f4623] tracking-tight mb-2">
            Comment ça marche ?
          </h2>
          <p className="text-[15px] text-gray-500 mb-8">
            Du panier à votre porte, en quatre étapes simples.
          </p>

          <div
            role="tablist"
            aria-label="Choisir le parcours"
           className="flex gap-5 md:gap-8 border-b border-[#E5DFD3] mb-9"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3.5 text-[16px] font-bold border-b-2 -mb-[1px] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0c6827] border-[#0c6827]'
                      : 'text-[#102c1a] border-transparent hover:text-[#0c6827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            className="flex flex-col gap-7"
          >
            {currentData.steps.map((step) => (
              <div key={step.number} className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-[#F27405] text-white text-[18px] font-bold flex items-center justify-center shrink-0">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#012e0e] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-gray-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne droite : arche fixe + image calée en bas */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <div className="w-[320px] md:w-[380px] max-w-full h-[420px] md:h-[490px] bg-[#F4BA86] ...">
            <img
              src={currentData.image}
              alt={currentData.alt}
              className="block w-full h-[92%] object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      {/* Bandeau bas : Votre supermarché arrive chez vous + Boutons Stores */}
      <div className="border-t border-[#EBE4D5] py-11 px-6">
        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[480px]">
            <h3 className="text-[24px] font-extrabold text-[#0f4623] tracking-tight mb-2">
              Votre supermarché arrive chez vous
            </h3>
            <p className="text-[14.5px] leading-relaxed text-gray-500">
              Commandez depuis votre téléphone, payez avec Wave ou Orange Money et recevez vos courses sans bouger de chez vous.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <button
              type="button"
              className="flex items-center gap-3 bg-white border-[1.5px] border-[#102c1a] rounded-full px-5 py-2.5 cursor-pointer hover:-translate-y-0.5 transition-transform"
            >
              <img
                src={googlePlayLogo}
                alt=""
                aria-hidden="true"
                className="w-5 h-5 object-contain"
              />
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 leading-tight">
                  BIENTÔT DISPONIBLE
                </span>
                <span className="text-[14px] font-bold text-[#102c1a] leading-tight">
                  Google Play
                </span>
              </div>
            </button>

            <button
              type="button"
              className="flex items-center gap-3 bg-white border-[1.5px] border-[#102c1a] rounded-full px-5 py-2.5 cursor-pointer hover:-translate-y-0.5 transition-transform"
            >
              <Apple size={22} fill="#102c1a" color="#102c1a" aria-hidden="true" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-semibold text-gray-500 leading-tight">
                  Bientôt disponible
                </span>
                <span className="text-[14px] font-bold text-[#102c1a] leading-tight">
                  l'App Store
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;