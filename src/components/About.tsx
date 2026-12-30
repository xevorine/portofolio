import React from 'react';
import { AnimatedSection } from './AnimatedSection';

const metrics = [
  { value: '4 Groups', label: 'Audit Teams Unified (BSI)' },
  { value: '85+ APIs', label: 'Enterprise Route Handlers' },
  { value: '93 Tests', label: 'Automated Ticketing Suite' },
  { value: '2 Internships', label: 'Banking & Education Systems' }
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-main-bg relative overflow-hidden">
      <div className="absolute left-10 bottom-10 w-64 h-64 bg-accent-soft/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto">
        <AnimatedSection className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-soft" />
            <span className="text-xs uppercase tracking-widest text-text-muted font-ui">
              Philosophy
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl text-text-primary font-display">
            About Me
          </h2>
        </AnimatedSection>

        {/* Quick Impact Metrics */}
        <AnimatedSection delay={0.05} className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="p-4 rounded-xl border border-border-warm bg-soft-panel/30 border-l-2 border-l-accent-main"
            >
              <div className="text-xl md:text-2xl font-display text-text-primary mb-1">
                {m.value}
              </div>
              <div className="text-[11px] font-ui text-text-muted leading-snug">
                {m.label}
              </div>
            </div>
          ))}
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Code-styled philosophy.md */}
          <div className="lg:col-span-8">
            <AnimatedSection delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-t-lg border-t border-x border-border-warm/80 bg-elevated-panel/40 text-xs font-mono text-text-secondary select-none">
                <span className="w-2 h-2 rounded-full bg-accent-fresh" />
                <span>philosophy.md</span>
              </div>

              <div className="p-6 rounded-r-xl rounded-b-xl border border-border-warm/80 bg-soft-panel/20 backdrop-blur-xs flex gap-4 font-mono text-xs md:text-sm">
                <div className="text-text-muted/30 select-none text-right pr-3 border-r border-border-warm/40 flex flex-col font-medium space-y-[1.12rem] md:space-y-[1.38rem] pt-0.5 shrink-0">
                  <span>01</span>
                  <span>02</span>
                  <span>03</span>
                  <span>04</span>
                  <span>05</span>
                  <span>06</span>
                </div>

                <div className="flex-1 font-ui text-text-secondary space-y-5">
                  <p className="text-base md:text-lg leading-relaxed">
                    I build practical software systems from database design to production deployment—spanning enterprise internal audit platforms at Bank Syariah Indonesia, real-time ticketing systems, and AI-powered WhatsApp automation.
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-text-muted">
                    Rather than chasing abstract trends, I focus on turning fragmented manual workflows into clean, reliable, and well-documented applications that teams actually enjoy using every day.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Focus Side Notes */}
          <div className="lg:col-span-4 lg:pl-6">
            <AnimatedSection delay={0.2}>
              <div className="border-l border-border-warm/60 pl-6 space-y-6 py-2 font-mono text-xs">
                <div>
                  <div className="text-accent-main font-semibold mb-1">web_systems:</div>
                  <div className="pl-4 border-l border-border-warm/30 space-y-1">
                    <div className="text-[9px] text-text-muted"><span className="text-accent-soft/75">focus:</span> &quot;Next.js &amp; Laravel&quot;</div>
                    <p className="text-[11px] text-text-secondary leading-normal font-ui">
                      Full-stack platforms, RBAC-protected APIs, and enterprise dashboards.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-accent-fresh font-semibold mb-1">ai_automation:</div>
                  <div className="pl-4 border-l border-border-warm/30 space-y-1">
                    <div className="text-[9px] text-text-muted"><span className="text-accent-soft/75">focus:</span> &quot;n8n, FastAPI &amp; Gemini&quot;</div>
                    <p className="text-[11px] text-text-secondary leading-normal font-ui">
                      Integrating AI copilots, stock bots, and automated moderation workflows.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-accent-soft font-semibold mb-1">data_structures:</div>
                  <div className="pl-4 border-l border-border-warm/30 space-y-1">
                    <div className="text-[9px] text-text-muted"><span className="text-accent-soft/75">focus:</span> &quot;MySQL &amp; PostgreSQL&quot;</div>
                    <p className="text-[11px] text-text-secondary leading-normal font-ui">
                      Normalized relational schemas, row locking, and audit trail integrity.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};
