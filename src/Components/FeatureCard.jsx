
export default function FeatureCard({ number, title, description }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-[#1B1F1A] p-7 transition duration-300 hover:-translate-y-2 hover:border-lime-400/50">
      <span className="text-sm font-bold text-lime-400">{number}</span>

      <h3 className="mt-8 text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-gray-400">
        {description}
      </p>
    </article>
  );
}
