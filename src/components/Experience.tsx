import React from 'react';
import { AnimatedSection } from './AnimatedSection';

interface ExperienceItem {
  number: string;
  period: string;
  role: string;
  company: string;
  type: string;
  highlights: string[];
  stack: string[];
}

const experiences: ExperienceItem[] = [
  {
    number: '01',
    period: 'Aug 2026 – Feb 2027',
    role: 'Full-Stack Developer Intern (MagangHub)',
    company: 'PT Bank Syariah Indonesia Tbk (BSI Pusat — SKAI)',
    type: 'Enterprise Banking',
    highlights: [
      'Led a ground-up revamp of AMANAH (Audit Management System) from a legacy PHP/Laravel system into a unified Next.js & TypeScript platform, consolidating workflows for all 4 SKAI audit groups (previously serving only 1 group).',
      'Digitized end-to-end internal audit workflows from planning to anti-fraud investigation with 23-role RBAC, 85 API route handlers, automated PDF/XLSX LHA exports, audit trail logging, and an integrated AI Copilot.',
      'Built the SKAI Certification & Manning Monitor dashboard to track mandatory banking certifications and workforce gaps across 5 audit divisions in real time for 98 employees.'
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'MySQL 8', 'Drizzle ORM', 'Better Auth']
  },
  {
    number: '02',
    period: 'Sep 2024 – Oct 2024',
    role: 'Backend Developer Intern',
    company: 'PT Sarana Info Tekno Mitra Solusi',
    type: 'Education System',
    highlights: [
      'Developed centralized Laravel RESTful APIs for a Hospitality Education System unifying course, lecturer, and classroom scheduling management.',
      'Automated real-time classroom availability synchronization to Android TV displays with RBAC middleware and indexed MySQL schemas, eliminating manual schedule updates.'
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Eloquent ORM', 'REST API']
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 bg-main-bg relative overflow-hidden">
      <div className="w-full max-w-4xl mx-auto">
        <AnimatedSection className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-fresh" />
            <span className="text-xs uppercase tracking-widest text-text-muted font-ui">
              Experience
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl text-text-primary font-display">
            Where I&apos;ve Built Systems
          </h2>
        </AnimatedSection>

        <div className="relative border-l border-border-warm/80 pl-6 md:pl-8 space-y-10">
          {experiences.map((exp, idx) => (
            <AnimatedSection key={exp.number} delay={idx * 0.1}>
              <div className="relative rounded-2xl border border-border-warm bg-soft-panel/30 p-6 md:p-8 shadow-lg">
                {/* Timeline node */}
                <span className="absolute -left-[31px] md:-left-[39px] top-8 w-3 h-3 rounded-full bg-accent-main ring-4 ring-main-bg" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="text-accent-main font-semibold">{exp.number}</span>
                    <span className="text-text-muted">/</span>
                    <span className="text-accent-fresh">{exp.type}</span>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-elevated-panel border border-border-warm text-text-secondary">
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl text-text-primary font-display mb-1">
                  {exp.role}
                </h3>
                <p className="text-sm font-ui text-accent-soft mb-5">
                  {exp.company}
                </p>

                <ul className="space-y-2.5 mb-6 text-xs md:text-sm text-text-secondary font-ui leading-relaxed">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-accent-main mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-main shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border-warm/50">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono rounded bg-elevated-panel/60 border border-border-warm text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
