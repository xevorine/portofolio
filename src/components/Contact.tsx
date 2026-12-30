import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { Magnetic } from './Magnetic';
import { Mail, MapPin, Clock, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-28 px-4 md:px-8 bg-main-bg relative overflow-hidden">
      <div className="ambient-glow w-[350px] h-[350px] bg-accent-soft/8 left-1/4 bottom-0 -translate-x-1/2 pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto relative z-10">
        {/* Header Row */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-fresh/30 bg-accent-fresh/10 text-accent-fresh text-xs font-mono mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-fresh animate-pulse" />
              <span>Open for Work &bull; 2026</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-text-primary font-display leading-tight">
              Let&apos;s build something <span className="italic text-accent-main">practical</span>.
            </h2>
          </div>

          <Magnetic>
            <a
              href={`${import.meta.env.BASE_URL}CV_Bivan_Pramudyto_2026.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent-main hover:bg-accent-soft text-main-bg font-ui font-medium text-sm transition-all duration-200 shadow-lg shadow-accent-main/10 shrink-0"
            >
              <FileText size={16} />
              <span>View Resume / CV</span>
              <ArrowUpRight size={15} />
            </a>
          </Magnetic>
        </AnimatedSection>

        {/* 2x2 Contact Bento Grid */}
        <AnimatedSection delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="p-5 rounded-2xl border border-border-warm bg-soft-panel/30 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-elevated-panel border border-border-warm text-accent-main shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-text-muted mb-1">Location</div>
              <div className="text-sm md:text-base font-ui text-text-primary font-medium">Surakarta / Jakarta, Indonesia</div>
              <div className="text-xs text-text-secondary mt-0.5">Open to remote &amp; on-site roles</div>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-border-warm bg-soft-panel/30 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-elevated-panel border border-border-warm text-accent-fresh shrink-0">
              <Clock size={18} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-text-muted mb-1">Working Hours</div>
              <div className="text-sm md:text-base font-ui text-text-primary font-medium">Mon – Fri &bull; 09:00 – 17:00 WIB</div>
              <div className="text-xs text-text-secondary mt-0.5">Full-Stack &amp; Backend Engineering</div>
            </div>
          </div>

          <a
            href="mailto:bivanpramudyto17@gmail.com"
            className="group p-5 rounded-2xl border border-border-warm bg-soft-panel/30 hover:border-accent-main/40 transition-colors flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-elevated-panel border border-border-warm text-accent-main shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-text-muted mb-1">Email</div>
                <div className="text-sm md:text-base font-ui text-text-primary font-medium group-hover:text-accent-main transition-colors break-all">
                  bivanpramudyto17@gmail.com
                </div>
                <div className="text-xs text-text-secondary mt-0.5">Direct inquiries &amp; interviews</div>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-text-muted group-hover:text-accent-main shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="p-5 rounded-2xl border border-border-warm bg-soft-panel/30 flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-elevated-panel border border-border-warm text-accent-cool shrink-0">
                <Linkedin size={18} />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-text-muted mb-1">Socials</div>
                <div className="flex flex-wrap items-center gap-3 mt-1 font-ui text-sm">
                  <a
                    href="https://www.linkedin.com/in/bivan-pramudyto-a176ba245/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-primary hover:text-accent-main transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    LinkedIn <ArrowUpRight size={13} className="opacity-70" />
                  </a>
                  <span className="text-border-warm">/</span>
                  <a
                    href="https://github.com/xevorine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-primary hover:text-accent-main transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <Github size={14} /> GitHub <ArrowUpRight size={13} className="opacity-70" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
