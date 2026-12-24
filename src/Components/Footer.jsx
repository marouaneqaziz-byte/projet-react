
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0C09] px-6 py-10 md:px-16">
      <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
        <a href="#" className="text-xl font-black text-white">
          NAJM <span className="text-lime-400">/</span> Sprint Hub
        </a>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <a href="#programme" className="hover:text-lime-400 transition">Programme</a>
          <a href="#projet" className="hover:text-lime-400 transition">Projet</a>
          <a href="#contact" className="hover:text-lime-400 transition">Contact</a>
        </div>
      </div>

      <p className="pt-8 text-center text-sm text-gray-500">
        © {year} NAJM / Sprint Hub. Tous droits réservés.
      </p>
    </footer>
  );
}
