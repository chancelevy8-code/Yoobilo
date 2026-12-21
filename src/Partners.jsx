import React from 'react';
import { Store } from 'lucide-react';

const PARTNERS = [
  'Auchan Sacré-Cœur',
  'Auchan Mermoz',
  'BringMe',
  'Auchan Yoff',
  'Carrefour',
];

const Partners = () => {
  return (
    <section id="enseignes" className="bg-[#FFF8EE] text-[#102c1a]">
      <div className="max-w-[1140px] mx-auto py-12 md:py-20 px-6">
        <div className="w-full max-w-[760px]">
          <h2 className="text-[26px] font-bold text-[#0f4623] tracking-tight mb-2">
            Les enseignes que vous aimez
          </h2>
          <p className="text-[13px] text-gray-500 pb-5 border-b border-gray-400">
            Nous travaillons avec des supermarchés reconnus pour des prix fiables et des reçus clairs.
          </p>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 pt-6 md:flex md:flex-nowrap md:items-center md:justify-between">
            {PARTNERS.map((name) => (
              <li key={name} className="flex items-center gap-2.5 shrink-0">
                <Store
                  size={22}
                  strokeWidth={1.75}
                  className="text-[#102c1a] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[14px] font-bold text-[#012e0e] whitespace-nowrap">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Partners;