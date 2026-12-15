import { Scale, ShieldCheck, CheckCircle2 } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";

export default function PracticeAreas() {
  return (
    <section
      id="areas-de-atuacao"
      className="scroll-mt-24 py-24 px-6 md:px-12 bg-neutral-50 border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary bg-primary/10 px-4 py-1.5 rounded-full inline-block">
            Especialidades do Escritório
          </span>
          <h2 className="text-3xl md:text-5xl font-extralight text-secondary uppercase">
            Áreas de <span className="font-bold font-serif italic text-primary">Atuação</span>
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Atuação pautada pelo estudo técnico individualizado de cada demanda, com foco na
            orientação clara e na segurança jurídica.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10">
          {SITE_DATA.practiceAreas.map((area, idx) => {
            const Icon = idx === 0 ? ShieldCheck : Scale;
            return (
              <article
                key={area.id}
                className="bg-white rounded-[2.5rem] p-10 md:p-12 border border-gray-100 shadow-[0_15px_50px_rgba(30,58,138,0.05)] hover:shadow-[0_25px_60px_rgba(4,120,87,0.1)] transition-all duration-500 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon size={28} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-secondary bg-secondary/10 px-4 py-1.5 rounded-full">
                      {area.tag}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl md:text-3xl font-bold text-secondary">{area.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                      {area.description}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2 border-t border-gray-100">
                    {area.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed"
                      >
                        <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
