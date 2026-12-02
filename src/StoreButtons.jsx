import { Apple } from 'lucide-react';
import googlePlayLogo from './assets/googleplay.avif';

const StoreButtons = ({ compact = false }) => {
  const btn = compact
    ? 'flex items-center gap-2 bg-white border border-black rounded-full px-3 py-1 cursor-pointer hover:-translate-y-0.5 transition-transform whitespace-nowrap'
    : 'flex items-center gap-2.5 bg-white border-[1.5px] border-black rounded-full px-4 py-1.5 cursor-pointer hover:-translate-y-0.5 transition-transform';
  const small = compact ? 'text-[8px]' : 'text-[9px]';
  const big = compact ? 'text-[12px]' : 'text-[14px]';
  const iconSize = compact ? 16 : 20;

  return (
    <div className={`flex items-center ${compact ? 'gap-2.5 flex-nowrap' : 'gap-3 flex-wrap'}`}>
      <button type="button" className={btn}>
        <img
          src={googlePlayLogo}
          alt=""
          aria-hidden="true"
          style={{ width: iconSize, height: iconSize }}
          className="object-contain"
        />
        <div className="flex flex-col text-left">
          <span className={`${small} font-medium uppercase leading-tight text-black`}>
            Bientôt disponible
          </span>
          <span className={`${big} font-semibold leading-tight text-black`}>Google Play</span>
        </div>
      </button>

      <button type="button" className={btn}>
        <Apple size={iconSize + 2} fill="#000" color="#000" aria-hidden="true" />
        <div className="flex flex-col text-left">
          <span className={`${small} font-medium leading-tight text-black`}>Bientôt disponible</span>
          <span className={`${big} font-semibold leading-tight text-black`}>l'App Store</span>
        </div>
      </button>
    </div>
  );
};

export default StoreButtons;