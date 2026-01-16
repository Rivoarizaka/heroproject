import { FaCalendarAlt, FaArrowDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="bg-black text-white flex flex-col min-h-screen py-16 px-8 items-center justify-center">
      <div className="max-w-3xl mx-auto">
        {/* Bulle */}
        <div className="flex justify-center mb-6">
          <div className="bg-white text-black flex flex-row items-center justify-center px-6 py-4 rounded-full font-semibold shadow-md">
            <img src="/2_Logo_Bulle.png" alt="Logo" className="w-10 h-10 mr-2" />
            <div className="text-lg md:text-xl font-bold">
              CRÉER UN SITE WEB <span className="underline"> VRAIMENT</span> UNIQUE
            </div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-center text-4xl md:text-5xl font-semibold leading-tight mb-6">
          Votre <span className="text-[#70DAAC]">site</span> doit <span className="text-[#70DAAC]">donner envie</span>{" "}
          de <br />
          <span className="text-[#70DAAC]">rester</span>, pas de{" "}
          <span className="line-through text-black">
            <span className="text-[#70DAAC]">revenir</span>
            <span className="text-white"> en</span> <br />
            <span className="text-[#70DAAC]"> arrière</span>
          </span>
          .
        </h1>

        {/* Subheadline */}
        <p className="text-center text-lg md:text-xl text-gray-400 mb-8">
          Design moderne, SEO solide, Suivi complet :<br />
          on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-18 md:gap-4">
          <div className="relative">
            <img src="/3_Un_Ptit_Click.png" alt="Decoration" className="absolute top-8 -left-16" />
            <button className="flex items-center gap-2 px-6 py-3 rounded-lg text-black font-semibold bg-gradient-to-r from-[#70DAAC] to-[#2EA07C] hover:from-[#2EA07C] hover:to-[#70DAAC]">
              <FaCalendarAlt />
              Prendre RDV
            </button>
          </div>
          {/* Button 2 */}
          <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#70DAAC] text-[#70DAAC] font-semibold hover:bg-[#70DAAC] hover:text-black">
            <FaArrowDown />
            Découvrir nos projets
          </button>
        </div>
      </div>
    </section>
  );
}
