
import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";

const features = [
  {
    number: "01",
    title: "Découvrir",
    description: "Comprendre les objectifs, découvrir les outils et organiser les idées.",
  },
  {
    number: "02",
    title: "Construire",
    description: "Passer à la pratique et développer les différentes parties du projet.",
  },
  {
    number: "03",
    title: "Présenter",
    description: "Finaliser le travail et présenter le résultat devant les autres.",
  },
];

export default function Programme() {
  return (
    <section id="programme" className="bg-[#0A0C09] px-6 py-24 md:px-16">
      <SectionTitle
        kicker="Le parcours"
        title="Le programme"
        text="Trois étapes pour transformer une idée en une réalisation concrète."
        variant="dark"
      />

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.number}
            number={feature.number}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
