import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'Comment se passe le paiement ?',
    answer:
      "Vous payez un montant estimé via Wave ou Orange Money au moment de la commande. Après l'achat réel, un petit complément (plafonné) peut être réglé à la livraison si le total diffère.",
  },
  {
    question: 'Que se passe-t-il si un produit est indisponible ?',
    answer:
      "Vous choisissez à l'avance : être consulté, accepter un produit similaire ou être remboursé. Le Yoober applique votre choix.",
  },
  {
    question: 'Comment suis-je sûr de recevoir ma commande ?',
    answer:
      'Un code à 4 chiffres vous est donné. Vous ne le communiquez au Yoober qu’à la remise de votre commande.',
  },
  {
    question: 'Dans quelles zones livrez-vous ?',
    answer: 'Nous sommes en phase pilote à Dakar. Les zones couvertes seront élargies prochainement.',
  },
  {
    question: 'Comment devenir Yoober ?',
    answer: "Téléchargez l'app, inscrivez-vous et faites vérifier votre profil. Vous pouvez ensuite accepter des courses.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white text-[#102c1a]">
      <div className="max-w-[480px] mx-auto pt-14 pb-14 md:pt-24 md:pb-24 px-6">
       <h2 className="text-[24px] md:text-[28px] font-bold text-[#0f4623] tracking-tight text-center mb-8">
          Questions fréquentes
        </h2>

        <div className="border-t border-[#F1EBDD]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-[#F1EBDD]">
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left text-[13px] font-semibold text-gray-700 cursor-pointer"
                  >
                    {item.question}
                    {isOpen ? (
                      <Minus size={16} className="text-[#0c7a14] shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus size={16} className="text-[#0c7a14] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <p
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    className="pb-5 text-[12px] leading-relaxed text-gray-500"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;