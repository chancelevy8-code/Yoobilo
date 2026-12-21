import StoreButtons from './StoreButtons';
import qrCode from './assets/qrcode.webp';
import appScreen from './assets/app-code.webp';

const DownloadCTA = () => (
  <section id="telecharger" className="bg-white px-4 sm:px-6 py-10 md:py-16">
    <div className="max-w-[805px] mx-auto bg-[#FF9548] rounded-[24px] md:rounded-[32px] overflow-hidden px-6 pt-8 pb-0 md:px-10 md:py-10 flex flex-col md:flex-row-reverse items-start md:items-center justify-between gap-6 md:gap-8">
      <div className="w-full md:max-w-[420px]">
        <h2 className="text-[22px] md:text-[26px] font-extrabold leading-tight tracking-tight text-white mb-5 md:mb-6">
          Téléchargez Yoobilo et recevez vos courses sans bouger de chez vous.
        </h2>

        <StoreButtons compact live />

        <div className="flex items-center gap-4 mt-5 md:mt-6">
          <img
            src={qrCode}
            alt="QR code de téléchargement"
            className="w-[60px] h-[60px] bg-white block"
          />
          <p className="text-[12px] font-bold text-white leading-snug">
            Scannez pour télécharger
          </p>
        </div>
      </div>

      {/* Téléphone : à gauche, sous le QR code sur mobile, collé en bas de la carte */}
      <img
        src={appScreen}
        alt="Écran de l'application Yoobilo"
        className="block w-[170px] md:w-[130px] h-auto rounded-t-[22px] md:rounded-[22px] shrink-0 self-start md:self-center mt-2 md:mt-0"
      />
    </div>
  </section>
);

export default DownloadCTA;