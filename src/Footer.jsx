import StoreButtons from './StoreButtons';
import logoWhite from './assets/logoYoobilow.svg';

const COLUMNS = [
  {
    title: 'Découvrir',
    links: [
      { label: 'Comment ça marche', url: '#comment-ca-marche' },
      { label: 'Fonctionnalités', url: '#fonctionnalites' },
      { label: 'Enseignes', url: '#enseignes' },
      { label: 'Devenir Yoober', url: '#devenir-yoober' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos', url: '#' },
      { label: 'Carrières', url: '#' },
      { label: 'Aide et support', url: '#' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: "Conditions d'utilisation", url: '#' },
      { label: 'Confidentialité', url: '#' },
      { label: 'Conditions Yoober', url: '#' },
      { label: 'Confidentialité Yoober', url: '#' },
      { label: 'Mentions légales', url: '#' },
      { label: 'Gérer les cookies', url: '#' },
    ],
  },
];

const Footer = () => (
  <footer className="relative overflow-hidden bg-[#243142] text-white">
    {/* Courbe blanche en haut */}
    <div className="h-[68px] bg-white rounded-b-[50%]" aria-hidden="true" />

    {/* Filigrane "Yoobilo" en contour, coupé en bas à droite */}
   <span
  className="absolute -right-4 -bottom-[70px] -rotate-[9deg] text-[170px] font-medium leading-none whitespace-nowrap select-none pointer-events-none text-transparent opacity-40 tracking-tight"
  style={{ WebkitTextStroke: '1.5px #3d8a8f' }}
  aria-hidden="true"
>
  Yoobilo
</span>

    <div className="relative max-w-[924px] mx-auto px-6 pt-16 pb-12 flex flex-col md:flex-row gap-10 md:gap-0">
      {/* Colonne gauche */}
      <div className="md:w-[353px] shrink-0">
        <img src={logoWhite} alt="Yoobilo" className="h-6 w-auto block mb-3" />
        <p className="text-[11px] font-semibold leading-[20px] max-w-[260px] mb-3">
          Courses, achats et livraison à la demande. Pilote à Dakar, Sénégal.
        </p>
        <StoreButtons compact live />
        <p className="text-[10px] text-gray-400 mt-3">
          © 2026 <span className="underline">KITADIL</span>. Tous droits réservés.
        </p>
      </div>

      {/* Colonnes de liens */}
      <div className="grid grid-cols-2 sm:flex gap-x-10 gap-y-8">
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[11px] font-bold uppercase mb-4">{col.title}</h3>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="text-[11px] leading-4 text-gray-400 hover:text-white transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;