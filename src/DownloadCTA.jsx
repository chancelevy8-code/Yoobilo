import React from 'react';
import StoreButtons from './StoreButtons';
import qrCode from './assets/qrcode.webp';       // ← ton QR code
import appScreen from './assets/app-code.webp'; // ← capture « code de remise »

const DownloadCTA = () => (
  <section id="telecharger" className="bg-white px-6 py-16">
    <div className="max-w-[805px] mx-auto bg-[#FF9548] rounded-[32px] px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="max-w-[420px]">
        <h2 className="text-[26px] font-extrabold leading-tight tracking-tight text-white mb-6">
          Téléchargez Yoobilo et recevez vos courses sans bouger de chez vous.
        </h2>

        <StoreButtons />

        <div className="flex items-center gap-4 mt-6">
          <img src={qrCode} alt="QR code de téléchargement" className="w-[60px] h-[60px] bg-white block" />
          <p className="text-[12px] font-bold text-white leading-snug">
            Scannez pour télécharger
            <br />
            Bientôt disponible
          </p>
        </div>
      </div>

      <img
        src={appScreen}
        alt="Écran de l'application Yoobilo"
        className="block w-[130px] h-auto self-end md:self-center rounded-[22px] shrink-0"
      />
    </div>
  </section>
);

export default DownloadCTA;