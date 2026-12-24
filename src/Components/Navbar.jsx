
export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 md:px-16 py-6">
      <a href="#" className="text-xl font-black tracking-tight text-white">
        NAJM <span className="text-lime-400">/</span> Sprint Hub
      </a>

      <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
        <a href="#programme" className="hover:text-lime-400 transition">Programme</a>
        <a href="#projet" className="hover:text-lime-400 transition">Projet</a>
        <a href="#contact" className="hover:text-lime-400 transition">Contact</a>
      </div>

      <a
        href="#contact"
        className="rounded-full bg-lime-400 px-5 py-2.5 text-sm font-bold text-black hover:bg-lime-300 transition"
      >
        Rejoindre
      </a>
    </nav>
  );
}
