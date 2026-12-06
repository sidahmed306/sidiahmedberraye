"use client";

import { useLang } from "./LangProvider";
import { SectionHeader } from "./SectionHeader";
import { profile } from "@/data/profile";

export function CvSection() {
  const { t } = useLang();

  return (
    <section id="cv" className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader command={t.cv.command} title={t.cv.title} index="06" />

        <div className="bg-terminal-surface border border-terminal-border rounded-lg shadow-2xl overflow-hidden">
          {/* Barre de fenêtre */}
          <div className="flex items-center gap-2 px-4 py-3 bg-terminal-bg/80 border-b border-terminal-border">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-terminal-red" />
              <span className="w-3 h-3 rounded-full bg-terminal-yellow" />
              <span className="w-3 h-3 rounded-full bg-terminal-green" />
            </div>
            <span className="ml-2 text-xs text-terminal-dim truncate">~/documents/{profile.cvFileName}</span>
          </div>

          <div className="p-6 sm:p-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-terminal-text leading-relaxed">
                <span className="text-terminal-green">$</span> {t.cv.text}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={profile.cvUrl}
                  download={profile.cvFileName}
                  className="px-5 py-2.5 bg-terminal-green text-terminal-bg font-bold rounded hover:bg-terminal-green/90 transition-colors text-sm inline-flex items-center gap-1"
                >
                  {t.cv.download} ↓
                </a>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 border border-terminal-cyan text-terminal-cyan rounded hover:bg-terminal-cyan/10 transition-colors text-sm inline-flex items-center gap-1"
                >
                  {t.cv.open} ↗
                </a>
              </div>

              <p className="mt-5 text-xs text-terminal-comment">// {t.cv.meta}</p>
            </div>

            {/* Aperçu */}
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.cv.open}
              className="group block mx-auto w-full max-w-sm"
            >
              <div className="rounded-md p-1 bg-gradient-to-br from-terminal-cyan via-terminal-purple to-terminal-green transition-transform duration-300 group-hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.cvPreviewUrl}
                  alt={t.cv.preview}
                  width={990}
                  height={1400}
                  loading="lazy"
                  className="w-full rounded bg-white"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
