"use client";

import { useLang } from "./LangProvider";
import { SectionHeader } from "./SectionHeader";
import { education, events, certifications } from "@/data/profile";

export function Education() {
  const { t, lang } = useLang();

  return (
    <section id="education" className="py-20 px-4 sm:px-6 bg-terminal-surface/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeader command={t.education.command} title={t.education.title} index="05" />

        <div className="space-y-6">
          {education.map((ed) => (
            <div
              key={ed.period}
              className="bg-terminal-surface border border-terminal-border rounded-lg p-6 sm:p-8 card-glow"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-terminal-heading mb-1">{ed.degree[lang]}</h3>
                  <p className="text-terminal-cyan">{ed.school}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {ed.current && (
                    <span className="px-3 py-1 bg-terminal-green/10 border border-terminal-green/30 text-terminal-green text-xs rounded-full flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
                      {t.education.current} — {t.education.year}
                    </span>
                  )}
                  <span className="text-xs text-terminal-dim">{ed.period}</span>
                </div>
              </div>

              {ed.current && (
                <p className="text-terminal-text text-sm leading-relaxed mt-4 pt-4 border-t border-terminal-border">
                  {t.education.description}
                </p>
              )}
            </div>
          ))}

          {/* Certifications */}
          {certifications.map((c) => (
            <div
              key={c.name.fr}
              className="bg-terminal-surface border border-terminal-border rounded-lg p-6 card-glow"
            >
              <div className="text-xs text-terminal-comment mb-2">// {t.education.certifications}</div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-terminal-heading">
                  <span className="text-terminal-yellow">✓</span> {c.name[lang]}
                </h3>
                <span className="text-xs px-2 py-1 bg-terminal-bg border border-terminal-border rounded text-terminal-cyan">
                  {c.issuer}
                </span>
              </div>
            </div>
          ))}

          {/* Événements */}
          {events.map((e) => (
            <div
              key={e.name}
              className="bg-terminal-surface border border-terminal-border rounded-lg p-6 card-glow"
            >
              <div className="text-xs text-terminal-comment mb-2">
                // {lang === "fr" ? "Expériences & événements" : "Experiences & events"}
              </div>
              <h3 className="text-lg font-bold text-terminal-purple">{e.name}</h3>
              <p className="text-terminal-text text-sm leading-relaxed mt-2">{e.description[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
