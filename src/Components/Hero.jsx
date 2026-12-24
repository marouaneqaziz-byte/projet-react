
export default function Hero() {
  return (
    <section className="grid min-h-[650px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-16">
      <div>
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
          NAJM DIGITAL PRESENTS
        </p>

        <h1 className="max-w-2xl text-5xl font-black leading-tight text-white md:text-7xl">
          Une semaine.
          <br />
          <span className="text-lime-400">Un sprint.</span>
          <br />
          Un projet.
        </h1>

        <p className="mt-7 max-w-lg text-lg leading-8 text-gray-400">
          Une expérience pratique pour apprendre, collaborer et transformer
          vos idées en un projet concret.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#programme" className="rounded-full bg-lime-400 px-7 py-3 font-bold text-black hover:bg-lime-300 transition">
            Programme
          </a>
          <a href="#projet" className="rounded-full border border-white/20 px-7 py-3 font-bold text-white hover:border-lime-400 transition">
            Projet
          </a>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#1B1F1A] p-8 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="text-sm text-gray-400">SPRINT OVERVIEW</span>
          <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs text-lime-400">
            ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#0A0C09] p-4">
            <p className="text-3xl font-black text-lime-400">07</p>
            <p className="mt-2 text-xs text-gray-400">Days</p>
          </div>
          <div className="rounded-2xl bg-[#0A0C09] p-4">
            <p className="text-3xl font-black text-lime-400">01</p>
            <p className="mt-2 text-xs text-gray-400">Project</p>
          </div>
          <div className="rounded-2xl bg-[#0A0C09] p-4">
            <p className="text-3xl font-black text-lime-400">100%</p>
            <p className="mt-2 text-xs text-gray-400">Practice</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 p-6">
          <p className="text-sm text-gray-400">THE MAIN GOAL</p>
          <h2 className="mt-3 text-2xl font-bold text-white">
            Learn by building.
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Plan, create and present a real project with a practical mindset.
          </p>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-lime-400"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
