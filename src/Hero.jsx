import { Smartphone, Truck } from 'lucide-react';

import tel1 from './assets/tel1.webp';
import tel2 from './assets/tel2.webp';
import tel3 from './assets/tel3.webp';

const AVANTAGES = [
  { id: 1, Icon: Smartphone, texte: 'Paiement Wave & Orange Money' },
  { id: 2, Icon: Truck, texte: 'Suivi en temps réel' },
];

const phone =
  'shrink-0 h-auto bg-white border-4 sm:border-[6px] border-white outline outline-1 outline-[#e5e7eb] rounded-[18px] sm:rounded-[26px] shadow-[0_20px_30px_-10px_rgba(0,0,0,0.12)]';

function Hero() {
  return (
    <section className="bg-[#FCF7EE] px-6 pt-8 pb-12 md:pt-14 md:pb-20 text-center overflow-hidden">
      <div className="max-w-[600px] mx-auto">
        {/* Badges : l'un sous l'autre sur mobile, côte à côte sur ordinateur */}
        <ul className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 mb-6">
          {AVANTAGES.map(({ id, Icon, texte }) => (
            <li key={id} className="flex items-center gap-2">
              <Icon size={18} color="#15803d" aria-hidden="true" />
              <span className="text-[13px] font-medium text-gray-800">{texte}</span>
            </li>
          ))}
        </ul>

        <h1 className="text-[32px] sm:text-[46px] font-extrabold text-[#161616] leading-[1.15] tracking-[-0.025em] mb-5">
          Vos courses au supermarché, livrées chez vous.
        </h1>

        <p className="text-[14px] sm:text-[16px] text-gray-700 leading-relaxed mb-8">
          Commandez vos produits chez Auchan, Carrefour et d'autres enseignes. Un Yoober fait vos
          courses et vous livre, avec des prix transparents et un suivi en direct.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-center">
          <button
            type="button"
            className="w-full sm:w-auto bg-[#0c6b12] text-white rounded-full px-7 py-3.5 text-[14px] font-bold cursor-pointer"
          >
            Téléchargez l'app
          </button>
          <button
            type="button"
            className="w-full sm:w-auto bg-transparent text-[#0c6b12] border border-gray-400 rounded-full px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
          >
            Voir comment ça marche
          </button>
        </div>
      </div>

      {/* Téléphones sous le texte */}
      <div className="flex items-end justify-center gap-2 sm:gap-[18px] mt-10 md:mt-12">
        <img
          src={tel1}
          alt="Écran 1"
          className={`${phone} w-[100px] sm:w-[175px] translate-y-4 sm:translate-y-6 -translate-x-1 -rotate-6`}
        />
        <img
          src={tel2}
          alt="Écran 2"
          className={`${phone} w-[120px] sm:w-[205px] -translate-y-2 sm:-translate-y-3.5 z-10`}
        />
        <img
          src={tel3}
          alt="Écran 3"
          className={`${phone} w-[100px] sm:w-[175px] translate-y-4 sm:translate-y-6 translate-x-1 rotate-6`}
        />
      </div>
    </section>
  );
}

export default Hero;