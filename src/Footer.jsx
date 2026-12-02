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
      { label: 'Contact', url: '#' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: "Conditions d'utilisation", url: '#' },
      { label: 'Confidentialité', url: '#' },
    ],
  },
];

const Footer = () => (
  <footer className="bg-[#243142] text-white">
    {/* Courbe blanche en haut */}
    <div className="h-14 bg-white rounded-b-[50%]" aria-hidden="true" />

    <div className="max-w-[760px] mx-auto px-6 pt-8 pb-10 flex flex-col md:flex-row md:justify-between gap-10">
      {/* Colonne gauche */}
      <div className="md:w-[290px] shrink-0">
        <img src={logoWhite} alt="Yoobilo" className="h-6 w-auto block mb-3" />
        <p className="text-[11px] font-semibold leading-snug max-w-[250px] mb-3">
          Courses, achats et livraison à la demande. Pilote à Dakar, Sénégal.
        </p>
        <StoreButtons compact />
        <p className="text-[10px] text-gray-400 mt-3">
          © 2026 <span className="underline">KITADIL</span>. Tous droits réservés.
        </p>
      </div>

      {/* Colonnes de liens */}
      <div className="flex gap-x-9">
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[11px] font-bold uppercase mb-3">{col.title}</h3>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="text-[11px] text-gray-400 hover:text-white transition-colors whitespace-nowrap"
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