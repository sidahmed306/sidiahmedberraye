"use client";

import { useLang } from "./LangProvider";
import { SectionHeader } from "./SectionHeader";
import { experiences } from "@/data/profile";

const badge = {
  internship: { label: "intern", cls: "border-terminal-green/40 bg-terminal-green/10 text-terminal-green" },
  volunteer: { label: "volunteer", cls: "border-terminal-purple/40 bg-terminal-purple/10 text-terminal-purple" },
  founder: { label: "founder", cls: "border-terminal-yellow/40 bg-terminal-yellow/10 text-terminal-yellow" },
  club: { label: "club", cls: "border-terminal-cyan/40 bg-terminal-cyan/10 text-terminal-cyan" },
} as const;

export function Experience() {
  const { t, lang } = useLang();

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 bg-terminal-surface/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeader command={t.experience.command} title={t.experience.title} index="02" />

        <div className="space-y-6">
          {experiences.map((exp) => (
            <article
              key={exp.slug}
              className="bg-terminal-surface border border-terminal-border rounded-lg overflow-hidden card-glow"
            >
              {/* Barre de titre façon terminal */}
              <div className="px-4 py-3 bg-terminal-bg/60 border-b border-terminal-border flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-terminal-dim">~/experience/</span>
                  <span className="text-terminal-cyan font-bold">{exp.slug}</span>
                  <span className={`px-2 py-0.5 rounded-full border ${badge[exp.type].cls}`}>
                    {t.experience[badge[exp.type].label]}
                  </span>
                </div>
                {exp.current ? (
                  <span className="text-xs text-terminal-green flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
                    {t.experience.current}
                  </span>
                ) : (
                  <span className="text-xs text-terminal-yellow">{exp.period[lang]}</span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg sm:text-xl font-bold text-terminal-heading">
                  {exp.company && (
                    <>
                      <span className="text-terminal-purple">{exp.company}</span> —{" "}
                    </>
                  )}
                  {exp.companyFull[lang]}
                </h3>
                <p className="text-terminal-cyan mt-1">{"> "}{exp.role[lang]}</p>
                <p className="text-xs text-terminal-dim mt-1">// {exp.department[lang]}</p>
                {exp.url && (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-sm text-terminal-green hover:text-terminal-cyan transition-colors"
                  >
                    ↗ {exp.urlLabel ? exp.urlLabel[lang] : t.experience.visit}
                  </a>
                )}

                <ul className="mt-5 space-y-2">
                  {exp.bullets.map((b) => (
                    <li key={b.fr} className="flex gap-3 text-sm text-terminal-text leading-relaxed">
                      <span className="text-terminal-green shrink-0">▸</span>
                      <span>{b[lang]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-terminal-border">
                  <div className="text-xs text-terminal-comment mb-2">// {exp.type === "internship" ? t.experience.stack : lang === "fr" ? "Domaines" : "Areas"}</div>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-terminal-bg border border-terminal-border rounded text-terminal-cyan"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
