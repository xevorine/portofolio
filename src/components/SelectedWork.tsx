import React from 'react';
import { projects, Project } from '../data/projects';
import { AnimatedSection } from './AnimatedSection';

export const SelectedWork: React.FC<{ onSelectProject: (project: Project) => void }> = ({ onSelectProject }) => {
  const featuredProject = projects[0];
  const listProjects = projects.slice(1);

  return (
    <section id="work" className="py-24 px-4 md:px-8 bg-sec-bg relative">
      <div className="w-full max-w-4xl mx-auto">

        {/* Section Header */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-main" />
            <span className="text-xs uppercase tracking-widest text-text-muted font-ui">
              Showcase
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl text-text-primary font-display">
            Selected Work
          </h2>
        </AnimatedSection>

        {/* Featured Project */}
        <AnimatedSection className="mb-20">
          <div
            onClick={() => onSelectProject(featuredProject)}
            className="card-hover-glow group relative rounded-2xl border border-border-warm bg-soft-panel/30 overflow-hidden shadow-xl cursor-pointer flex flex-col"
          >
            {/* Window header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border-warm/60 bg-elevated-panel/20 select-none shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]/80 inline-block" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]/80 inline-block" />
                <span className="w-2 h-2 rounded-full bg-[#10B981]/80 inline-block" />
              </div>
              
              {/* Active Tab */}
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-text-secondary font-mono bg-main-bg/50 px-3 py-1 rounded border border-border-warm/30 -mb-3.5 mt-[-4px] relative z-10 border-b-transparent">
                <span className="text-[#3178C6] font-bold text-[8px]">TS</span>
                <span>amanah_audit_api.ts</span>
              </div>
              
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-widest hidden sm:inline">
                editor
              </div>
            </div>

            {/* Visual background details */}
            <div className="absolute top-12 right-0 w-80 h-80 bg-accent-fresh/5 rounded-full filter blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-10 items-center relative">
              {/* Content Part (Left) */}
              <div className="md:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 text-xs md:text-sm font-ui mb-4">
                    <span className="font-semibold text-accent-main">{featuredProject.number}</span>
                    <span className="text-text-muted">/</span>
                    <span className="text-text-secondary">{featuredProject.category}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl text-text-primary font-display mb-4">
                    {featuredProject.title}
                  </h3>

                  {/* Description with Line Numbers */}
                  <div className="flex font-mono text-xs md:text-sm leading-relaxed mb-6">
                    <div className="text-text-muted/30 select-none text-right pr-3 border-r border-border-warm/40 mr-3 flex flex-col font-medium">
                      <span>01</span>
                      <span>02</span>
                      <span>03</span>
                      <span>04</span>
                    </div>
                    <p className="text-text-secondary font-ui flex-1 leading-relaxed">
                      {featuredProject.description}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-text-muted mb-6 font-mono">
                    <span className="text-accent-soft mr-2 font-bold font-ui">Built with:</span>
                    <span className="text-text-secondary">{featuredProject.tech.join(' • ')}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(featuredProject);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-ui text-accent-main hover:text-accent-soft transition-colors duration-200 font-medium group/link link-underlined cursor-pointer"
                  >
                    View Project
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Graphical Part (Right) */}
              <div className="md:col-span-5 relative h-56 md:h-64 rounded-xl bg-main-bg/70 border border-border-warm overflow-hidden flex flex-col justify-between p-5 select-none shadow-inner">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-fresh via-transparent to-transparent pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between border-b border-border-warm/60 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-fresh" />
                    <span className="font-mono text-[10px] text-text-primary font-semibold tracking-wide">AMANAH // SKAI BSI</span>
                  </div>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-accent-fresh/15 text-accent-fresh border border-accent-fresh/30">
                    23 ROLES RBAC
                  </span>
                </div>

                <div className="relative z-10 grid grid-cols-5 gap-1.5 my-auto font-mono text-[9px] text-center">
                  {['AAP', 'KKA', 'CAT', 'LHA', 'DMTL'].map((stage, i) => (
                    <div
                      key={stage}
                      className={`py-2 px-1 rounded border ${
                        i < 4
                          ? 'bg-accent-fresh/10 border-accent-fresh/30 text-accent-fresh'
                          : 'bg-accent-main/15 border-accent-main/40 text-accent-main'
                      }`}
                    >
                      <div className="font-bold">{stage}</div>
                      <div className="text-[7px] opacity-75 mt-0.5">{i < 4 ? 'DONE' : 'ACTIVE'}</div>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 space-y-1.5 font-mono text-[9px] text-text-muted border-t border-border-warm/60 pt-2.5">
                  <div className="flex justify-between">
                    <span>API Route Handlers</span>
                    <span className="text-text-primary">85 endpoints</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Session &amp; Audit Trail</span>
                    <span className="text-accent-fresh flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-fresh animate-pulse" />
                      HMAC + Log Active
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </AnimatedSection>

        {/* Regular Projects List */}
        <div className="space-y-0">
          {listProjects.map((project, idx) => {
            const getProjectFilename = (id: string) => {
              if (id === 'skai-sertifikasi') return 'skai_compliance.ts';
              if (id === 'srawuna-ticketing') return 'srawuna_checkout.php';
              if (id === 'color-of-anima') return 'anima_scoring.cs';
              if (id === 'analisis-saham') return 'stock_wa_bot.py';
              if (id === 'whatsapp-bot') return 'moderation_flow.json';
              return `${id}.json`;
            };
            const filename = getProjectFilename(project.id);
            const ext = filename.split('.').pop() || 'json';
            const extColor =
              ext === 'py'
                ? 'text-[#FF2D20]'
                : ext === 'ts'
                  ? 'text-[#3178C6]'
                  : ext === 'php'
                    ? 'text-accent-cool'
                    : ext === 'cs'
                      ? 'text-accent-fresh'
                      : 'text-accent-main';
            
            return (
              <AnimatedSection key={project.id} delay={idx * 0.08}>
                <div
                  onClick={() => onSelectProject(project)}
                  className="group relative border-b border-border-warm py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:border-accent-main/30 cursor-pointer"
                >
                  {/* Row highlight */}
                  <div className="absolute inset-x-[-16px] inset-y-1 bg-soft-panel/0 group-hover:bg-soft-panel/30 rounded-xl transition-all duration-300 -z-10" />

                  {/* Left: Extension badge, file path, Title, Category */}
                  <div className="flex items-start gap-4 md:gap-6 md:w-5/12">
                    <span className={`font-mono text-[10px] ${extColor} bg-elevated-panel/60 border border-border-warm px-2 py-0.5 rounded uppercase tracking-wider select-none shrink-0 mt-1`}>
                      {ext}
                    </span>

                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5 select-none">
                        <span className="font-mono text-[10px] text-text-muted/60">{`src/projects/${filename}`}</span>
                      </div>
                      
                      <h4 className="text-xl text-text-primary font-display transition-transform duration-300 group-hover:translate-x-1.5 mb-1">
                        {project.title}
                      </h4>
                      <span className="inline-block text-[11px] uppercase tracking-wider font-ui text-text-muted group-hover:text-accent-soft transition-colors duration-300">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Description & Tech */}
                  <div className="md:w-5/12 font-ui">
                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed mb-3">
                      {project.description}
                    </p>
                    <p className="text-[11px] text-text-muted font-mono">
                      <span className="text-accent-main mr-1.5">$</span>
                      {project.tech.join(' · ')}
                    </p>
                  </div>

                  {/* Right: Action Link */}
                  <div className="md:w-2/12 flex md:justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-ui text-text-muted hover:text-accent-main transition-colors duration-200 group/link cursor-pointer"
                    >
                      View Project
                      <svg
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

      </div>
    </section>
  );
};
