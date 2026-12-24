
export default function SectionTitle({
  kicker,
  title,
  text,
  variant = "dark",
}) {
  const isDark = variant === "dark";

  return (
    <div className="mb-12 max-w-2xl">
      <p className={`mb-3 text-sm font-bold uppercase tracking-[0.25em] ${
        isDark ? "text-lime-400" : "text-lime-700"
      }`}>
        {kicker}
      </p>

      <h2 className={`text-4xl font-black md:text-5xl ${
        isDark ? "text-white" : "text-[#0A0C09]"
      }`}>
        {title}
      </h2>

      <p className={`mt-5 leading-7 ${
        isDark ? "text-gray-400" : "text-slate-700"
      }`}>
        {text}
      </p>
    </div>
  );
}
