import React, { useState } from "react";
import { ExternalLink, Code, Server, Lightbulb, TrendingUp, Cpu, X } from "lucide-react";

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.082.824-.26.824-.578 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
import { PROJECTS_DATA, Project } from "../utils/data";

export const ProjectsZone: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <div className="space-y-6">
      {/* Visual projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS_DATA.map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="group relative bg-[#151922] border border-[#202634] rounded-xl p-6 hover:border-[#1FA4D3] hover:shadow-[0_0_20px_rgba(31,164,211,0.1)] transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Top row */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold">
                  {project.category}
                </span>
                <span className="text-[10px] font-mono-custom text-[#A3A9B8]">
                  CASE_STUDY // SEC_{project.id.toUpperCase()}
                </span>
              </div>

              <h3 className="font-heading font-bold text-lg text-[#F5F7FA] group-hover:text-[#1FA4D3] transition-colors mb-2.5">
                {project.title}
              </h3>

              <p className="text-xs text-[#A3A9B8] leading-relaxed mb-5 line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Metrics & Tech Summary */}
            <div>
              <div className="grid grid-cols-3 gap-2 border-t border-[#202634]/60 pt-4 mb-4">
                {project.metrics.slice(0, 3).map((metric, idx) => (
                  <div key={idx}>
                    <div className="text-[9px] text-[#A3A9B8] truncate">{metric.label}</div>
                    <div className="text-[11px] font-mono-custom font-bold text-[#F5F7FA]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-[#0B0E14] border border-[#202634] text-[9px] font-mono-custom text-[#1FA4D3]"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-2 py-0.5 rounded bg-[#0B0E14] border border-[#202634] text-[9px] font-mono-custom text-[#A3A9B8]">
                    +{project.techStack.length - 4} More
                  </span>
                )}
              </div>
            </div>

            {/* Glowing corner indicator */}
            <div className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-[#202634] group-hover:bg-[#1FA4D3] transition-colors" />
          </div>
        ))}
      </div>

      {/* Expanded Case Study Room Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-[#050608]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0B0E14] border border-[#202634] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col relative select-text">
            
            {/* Modal Titlebar */}
            <div className="sticky top-0 bg-[#0B0E14]/90 backdrop-blur-md border-b border-[#202634] px-6 py-4 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono-custom text-[#C38A3A] uppercase tracking-wider">
                  CASE STUDY EXPLORER
                </span>
                <h2 className="font-heading font-bold text-xl text-[#F5F7FA]">
                  {activeProject.title}
                </h2>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-1.5 rounded-full border border-[#202634] hover:border-red-500 hover:text-red-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Contents */}
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Top Row: Links and Key Performance Indicators */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#151922] border border-[#202634] p-5 rounded-xl">
                <div className="flex flex-wrap gap-4">
                  {activeProject.metrics.map((metric, idx) => (
                    <div key={idx} className="border-r border-[#202634] last:border-0 pr-6 mr-2">
                      <div className="text-[9px] text-[#A3A9B8] font-mono-custom uppercase tracking-wider">
                        {metric.label}
                      </div>
                      <div className="text-sm font-bold font-mono-custom text-[#1FA4D3]">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded bg-neutral-900 border border-[#202634] text-xs font-mono-custom text-[#F5F7FA] hover:border-[#1FA4D3] hover:text-[#1FA4D3] transition-colors flex items-center gap-1.5"
                  >
                    <GithubIcon />
                    Source Code
                  </a>
                  {activeProject.demoUrl && activeProject.demoUrl !== "#resume-zone" && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded bg-[#1FA4D3] text-black text-xs font-heading font-bold hover:bg-white transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Launch Live
                    </a>
                  )}
                </div>
              </div>

              {/* Grid: Problem Statement & Resolution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#151922]/50 border border-[#202634] p-5 rounded-xl space-y-2.5">
                  <div className="flex items-center gap-2 text-[#ef4444]">
                    <X className="w-4 h-4" />
                    <span className="font-heading font-bold text-xs uppercase tracking-wider">The Problem</span>
                  </div>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>

                <div className="bg-[#151922]/50 border border-[#202634] p-5 rounded-xl space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Lightbulb className="w-4 h-4" />
                    <span className="font-heading font-bold text-xs uppercase tracking-wider">The Engineering Resolution</span>
                  </div>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              {/* Core Architecture Blueprint Nodes */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#C38A3A]" />
                  <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#F5F7FA]">
                    Architecture & Microservice Design
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeProject.architecture.map((node, index) => (
                    <div
                      key={index}
                      className="bg-[#151922] border border-[#202634] p-3.5 rounded-lg text-xs flex gap-3 items-start"
                    >
                      <span className="font-mono-custom text-[10px] text-[#C38A3A] bg-[#C38A3A]/10 px-1.5 py-0.5 rounded border border-[#C38A3A]/30">
                        0{index + 1}
                      </span>
                      <p className="text-[#A3A9B8] leading-relaxed">{node}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack Allocation */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-[#1FA4D3]" />
                  <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#F5F7FA]">
                    Integrated Technology Matrix
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded bg-[#151922] border border-[#202634] text-xs font-mono-custom text-[#1FA4D3] flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1FA4D3]" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Source Highlight / Featured Code Snippet */}
              {activeProject.featuredCode && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-[#1FA4D3]" />
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#F5F7FA]">
                      Engineering Snippet // Core Logic
                    </span>
                  </div>
                  <div className="bg-[#050608] border border-[#202634] rounded-xl p-4 overflow-x-auto">
                    <pre className="font-mono-custom text-[11px] text-emerald-400/90 leading-relaxed whitespace-pre">
                      <code>{activeProject.featuredCode}</code>
                    </pre>
                  </div>
                </div>
              )}

              {/* Challenges vs Lessons Learned */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#202634] pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase text-[#A3A9B8]">
                    <TrendingUp className="w-4 h-4 text-[#C38A3A]" />
                    <span>Technical Challenges</span>
                  </div>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    {activeProject.challenges}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase text-[#A3A9B8]">
                    <Lightbulb className="w-4 h-4 text-[#1FA4D3]" />
                    <span>Engineering Lessons</span>
                  </div>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    {activeProject.lessons}
                  </p>
                </div>
              </div>

            </div>

            {/* Modal Sticky Footer */}
            <div className="sticky bottom-0 bg-[#0B0E14] border-t border-[#202634] px-6 py-4 flex justify-end">
              <button
                onClick={() => setActiveProject(null)}
                className="px-4 py-2 rounded bg-neutral-900 border border-[#202634] text-xs font-heading font-semibold text-[#A3A9B8] hover:text-white transition-colors"
              >
                Close Case Study
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
