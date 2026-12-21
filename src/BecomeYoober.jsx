import { Check } from 'lucide-react';
import scooter from './assets/scooter.webp';

const BENEFITS = [
  'Revenus flexibles, payés sur votre wallet',
  "Vous n'avancez pas d'argent : la carte Yoobilo paie en caisse",
  'Moto, vélo ou voiture acceptés',
  "Inscription et vérification simples depuis l'app",
];

const BecomeYoober = () => (
  <section id="devenir-yoober" className="relative overflow-hidden bg-[#0c7000] text-white">
    {/* Encoche crème en haut */}
    <div
      className="absolute left-1/2 -top-[55px] -translate-x-1/2 w-[110px] h-[110px] rounded-full bg-[#FFF8EE]"
      aria-hidden="true"
    />

    {/* Filigrane "Yoobilo" incliné, coupé à gauche et à droite */}
    <span text-[180px] md:text-[340px]
      className="absolute -left-10 md:-left-16 top-[36%] -translate-y-1/2 -rotate-[10deg]  font-extrabold leading-none whitespace-nowrap select-none pointer-events-none text-transparent opacity-20"
      style={{ WebkitTextStroke: '3px #ffffff' }}
      aria-hidden="true"
    >
      Yoobilo
    </span>

    {/* Contenu centré : texte + scooter */}
    <div className="relative max-w-[900px] mx-auto px-6 pt-20 pb-28 md:pt-32 md:pb-36 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
      <div>
        <h2 className="text-[22px] md:text-[24px] font-bold tracking-tight mb-5">Devenez Yoober</h2>

        <ul className="flex flex-col gap-4 mb-8">
          {BENEFITS.map((text) => (
            <li key={text} className="flex items-center gap-3 text-[12.5px] font-medium">
              <Check size={18} className="text-white/70 shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="bg-white text-[#0c7000] text-[11px] font-bold rounded-full px-4 py-2.5 cursor-pointer hover:-translate-y-0.5 transition-transform"
        >
          Devenir Yoober
        </button>
      </div>

      <img
        src={scooter}
        alt="Scooter de livraison Yoobilo"
        className="block w-[260px] md:w-[360px] max-w-full h-auto shrink-0 -scale-x-100"
      />
    </div>

    {/* Courbe blanche en bas */}
    <svg
      className="absolute bottom-0 left-0 w-full h-[50px] block"
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 10 Q50 -10 100 10 Z" fill="#ffffff" />
    </svg>
  </section>
);

export default BecomeYoober;