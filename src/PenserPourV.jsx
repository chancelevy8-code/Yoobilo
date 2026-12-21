import React from 'react';
import phoneMockup from './assets/penserpourv.webp'; 

const LEFT_FEATURES = [
  {
    title: 'Prix transparents',
    description: 'Produits et frais affichés séparément. Pas de surprise au paiement.',
  },
  {
    title: 'Suivi en temps réel',
    description: 'Suivez chaque étape, du magasin à votre porte, et appelez votre Yoober.',
  },
  {
    title: 'Paiement mobile',
    description: 'Wave et Orange Money, les moyens de paiement que vous utilisez déjà.',
  },
];

const RIGHT_FEATURES = [
  {
    title: 'Substitutions intelligentes',
    description: 'Un produit manque ? Validez un remplacement en un geste, avec photo à l’appui.',
  },
  {
    title: 'Preuve de livraison',
    description: 'Un code à 4 chiffres garantit que votre commande vous est bien remise.',
  },
  {
    title: 'Support à l’écoute',
    description: 'Un souci sur une commande ? Notre équipe vous répond rapidement.',
  },
];

const FeatureItem = ({ title, description }) => (
  <div>
    <div className="w-12 h-[5px] rounded-full bg-[#0c8a1a] mb-3" aria-hidden="true" />
    <h3 className="text-[17px] font-bold text-[#012e0e] mb-1.5">{title}</h3>
    <p className="text-[14.5px] leading-relaxed text-gray-500">{description}</p>
  </div>
);

const Features = () => {
  return (
    <section id="fonctionnalites" className="bg-white text-[#102c1a]">
      {/* Courbe de transition avec la section précédente (à retirer si elle est déjà gérée ailleurs) */}
      <div className="h-14 bg-[#FCF7EE] rounded-b-[50%]" aria-hidden="true" />

      <div className="max-w-[1140px] mx-auto py-12 md:py-20 px-6">
        {/* En-tête */}
        <div className="text-center mb-10 md:mb-16">
  <h2 className="text-[28px] md:text-[38px] font-bold text-[#0f4623] tracking-tight mb-2">
            Pensé pour vous simplifier la vie
          </h2>
          <p className="text-[15px] text-gray-500">
            Une expérience fiable, transparente et adaptée au quotidien.
          </p>
        </div>

        {/* Contenu : 3 colonnes sur grand écran, empilé sur mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-12 lg:gap-16">
          {/* Mockup : en premier sur mobile, au centre sur desktop */}
          <div className="flex justify-center order-first lg:order-none lg:col-start-2">
            <img
              src={phoneMockup}
              alt="Écran du panier dans l'application Yoobilo"
              className="block w-[260px] h-auto"
            />
          </div>

          {/* Colonne gauche */}
          <div className="flex flex-col gap-9 lg:col-start-1 lg:row-start-1 lg:items-end">
            <div className="flex flex-col gap-9 max-w-[320px] lg:max-w-[250px] w-full mx-auto lg:mx-0">
              {LEFT_FEATURES.map((feature) => (
                <FeatureItem key={feature.title} {...feature} />
              ))}
            </div>
          </div>

          {/* Colonne droite */}
          <div className="flex flex-col gap-9 lg:col-start-3 lg:row-start-1">
            <div className="flex flex-col gap-9 max-w-[320px] lg:max-w-[250px] w-full mx-auto lg:mx-0">
              {RIGHT_FEATURES.map((feature) => (
                <FeatureItem key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;