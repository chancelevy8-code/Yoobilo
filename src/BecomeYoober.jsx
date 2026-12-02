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

    {/* Filigrane "Yoobilo" incliné */}
    <span
      className="absolute -left-24 top-1/2 -translate-y-1/2 -rotate-[8deg] text-[380px] font-bold leading-none whitespace-nowrap select-none pointer-events-none text-transparent opacity-20"
      style={{ WebkitTextStroke: '3px #ffffff' }}
      aria-hidden="true"
    >
      Yoobilo
    </span>

    {/* Contenu centré : texte + scooter */}
    <div className="relative max-w-[820px] mx-auto px-6 pt-28 pb-36 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
      <div className="max-w-[400px]">
        <h2 className="text-[22px] font-bold tracking-tight mb-5">Devenez Yoober</h2>

        <ul className="flex flex-col gap-3.5 mb-7">
          {BENEFITS.map((text) => (
            <li key={text} className="flex items-center gap-3 text-[12px] font-medium">
              <Check size={16} className="text-white/60 shrink-0" aria-hidden="true" />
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
        className="block w-[290px] max-w-full h-auto shrink-0 -scale-x-100"
      />
    </div>

    {/* Courbe blanche en bas */}
    <div className="absolute bottom-0 left-0 w-full h-16 bg-white rounded-t-[50%]" aria-hidden="true" />
  </section>
);

export default BecomeYoober;