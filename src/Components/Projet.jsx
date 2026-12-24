
import SectionTitle from "./SectionTitle";

const points = [
  "Travail en équipe",
  "Apprentissage pratique",
  "Créativité et idées",
  "Présentation du résultat",
];

export default function Projet() {
  return (
    <section id="projet" className="bg-[#1B1F1A] px-6 py-24 md:px-16">
      <SectionTitle
        kicker="Le challenge"
        title="Un projet concret."
        text="Le sprint permet de passer de la théorie à la pratique en réalisant un projet étape par étape."
        variant="dark"
      />

      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold text-white">
            Construire quelque chose de réel.
          </h3>

          <p className="mt-4 leading-8 text-gray-400">
            Pendant cette expérience, les participants organisent leurs idées,
            travaillent sur une réalisation et préparent sa présentation.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((point, index) => (
              <div key={point} className="flex items-center gap-3 text-gray-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400/15 text-sm font-bold text-lime-400">
                  0{index + 1}
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0C09]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-400"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
            <span className="ml-3 text-xs text-gray-500">sprint-project.jsx</span>
          </div>

          <pre className="overflow-x-auto p-6 text-sm leading-8">
            <code>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-lime-400">project</span> = {"{"}
              {"\n"}
              {"  "}name: <span className="text-amber-300">"My Project"</span>,
              {"\n"}
              {"  "}team: <span className="text-amber-300">"Creative Team"</span>,
              {"\n"}
              {"  "}goal: <span className="text-amber-300">"Build & Learn"</span>,
              {"\n"}
              {"  "}status: <span className="text-amber-300">"Completed"</span>
              {"\n"}
              {"};"}
              {"\n\n"}
              <span className="text-purple-400">export default</span>{" "}
              <span className="text-lime-400">project</span>;
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
