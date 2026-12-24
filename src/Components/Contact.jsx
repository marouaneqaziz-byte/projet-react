
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="bg-sky-300 px-6 py-24 md:px-16">
      <div className="mx-auto max-w-4xl text-center">
        <SectionTitle
          kicker="Restons en contact"
          title="Prêt à rejoindre le sprint ?"
          text="Une question ou envie de participer ? Contactez-nous pour en savoir plus."
          variant="light"
        />

        <a
          href="mailto:contact@najm-digital.ma"
          className="inline-flex rounded-full bg-[#0A0C09] px-8 py-4 font-bold text-white transition hover:bg-[#2D3F0E]"
        >
          Nous contacter
        </a>
      </div>
    </section>
  );
}
