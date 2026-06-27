import React, { useState } from "react";
import { Cpu, Server, Database, Code, ShieldCheck, ChevronRight, Zap } from "lucide-react";

interface SkillItem {
  name: string;
  confidence: number; // percentage
  experience: string;
  relatedProjects: string[];
  description: string;
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  items: SkillItem[];
}

export const SkillsNetwork: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      id: "languages",
      name: "Programming Languages",
      icon: <Code className="w-4 h-4" />,
      color: "#1FA4D3",
      items: [
        { name: "Java", confidence: 90, experience: "2+ Years", relatedProjects: ["Advanced OOPs Models", "QuizOS Core Architecture"], description: "Primary object-oriented language. Highly proficient in clean design patterns, inheritance grids, and memory structures." },
        { name: "JavaScript", confidence: 95, experience: "3+ Years", relatedProjects: ["OmniCross", "ClimateX", "Resume Builder X Pro"], description: "Expert in asynchronous architectures, DOM optimization, Canvas vector drawing, and modern ES6+ structures." },
        { name: "Python", confidence: 85, experience: "2+ Years", relatedProjects: ["ClimateX Weather Forecaster", "Lightweight ML Fallback Engine"], description: "Utilized for machine learning, linear trends regression, and automation script tasks." },
        { name: "SQL", confidence: 88, experience: "2+ Years", relatedProjects: ["InAmigos Foundation Intern Backend", "DBMS Core Projects"], description: "Proficient in complex joining operations, indexing optimization, sub-queries, and structure constraints." }
      ]
    },
    {
      id: "frontend",
      name: "Frontend Engineering",
      icon: <Cpu className="w-4 h-4" />,
      color: "#C38A3A",
      items: [
        { name: "React.js", confidence: 95, experience: "3+ Years", relatedProjects: ["OmniCross", "ClimateX", "Resume Builder X Pro", "QuizOS"], description: "Expert with hook orchestrations, rendering optimizations, state-driven interfaces, and visual responsive dashboards." },
        { name: "Tailwind CSS", confidence: 95, experience: "3+ Years", relatedProjects: ["OmniCross", "ClimateX", "Developer HUD Dashboard"], description: "Mastery of atomic responsive utilities, custom CSS animations, and premium glassmorphism layouts." },
        { name: "HTML5 & CSS3", confidence: 98, experience: "4+ Years", relatedProjects: ["Resume Builder X Pro", "Interactive Portfolios"], description: "Complete knowledge of Semantic elements, Document Object Tree optimization, print-media queries, and flex/grid systems." },
        { name: "Canvas API", confidence: 92, experience: "1.5 Years", relatedProjects: ["OmniCross Command Center", "Space Shooter Secret Game"], description: "Building highly-optimized 60 FPS vector drawings, perspective projections, and particle physics systems." }
      ]
    },
    {
      id: "backend",
      name: "Backend & Systems",
      icon: <Server className="w-4 h-4" />,
      color: "#1FA4D3",
      items: [
        { name: "Node.js", confidence: 88, experience: "2+ Years", relatedProjects: ["The TechGen Projects", "InAmigos Foundation Intern API"], description: "Runtime systems development, file stream routing, npm module compilation, and non-blocking event loops." },
        { name: "Express", confidence: 88, experience: "2+ Years", relatedProjects: ["The TechGen backends", "InAmigos APIs"], description: "Building robust RESTful API endpoints, request validation, middleware pipelines, and CORS integrations." },
        { name: "REST APIs", confidence: 90, experience: "2+ Years", relatedProjects: ["ClimateX Meteorological Fetchers", "InAmigos Dashboard"], description: "Designing secure, properly formatted, stateless, and high-performance routing protocols." }
      ]
    },
    {
      id: "databases",
      name: "Databases & Storage",
      icon: <Database className="w-4 h-4" />,
      color: "#C38A3A",
      items: [
        { name: "DBMS Core", confidence: 92, experience: "Academic Core", relatedProjects: ["Sister Nivedita University coursework", "Database designs"], description: "Deep understanding of relational database theories, entity-relationship models, schema normalization, and ACID properties." },
        { name: "MongoDB", confidence: 82, experience: "1.5 Years", relatedProjects: ["Full-Stack Student Portals", "The TechGen DBs"], description: "NoSQL document model structuring, object references, and efficient JSON aggregate queries." },
        { name: "LocalStorage & Cache", confidence: 94, experience: "2+ Years", relatedProjects: ["ClimateX Offline Predictor", "Secret Game Highscores"], description: "Engineering offline-first on-device caches, encrypted LocalStorage hooks, and cookie buffers." }
      ]
    },
    {
      id: "engineering",
      name: "CS Fundamentals & Tools",
      icon: <ShieldCheck className="w-4 h-4" />,
      color: "#1FA4D3",
      items: [
        { name: "DSA", confidence: 90, experience: "Continuous", relatedProjects: ["GeeksforGeeks Mastery", "Code Optimizations"], description: "Data Structures and Algorithms master. Highly skilled in Hash Tables, Graphs, Tries, Trees, and Sorting optimizations." },
        { name: "OOP", confidence: 92, experience: "Continuous", relatedProjects: ["Java Class hierarchies", "System Designs"], description: "Object-Oriented Programming (OOPS) architectures. Expert in Abstraction, Encapsulation, Polymorphism, and modular patterns." },
        { name: "GitHub & Git", confidence: 95, experience: "3+ Years", relatedProjects: ["The TechGen Workflows", "Open Source Contributions"], description: "Advanced branch merging, conflict resolutions, git hooks, multi-contributor workflow coordinations, and deployment routines." }
      ]
    }
  ];

  const [activeCatId, setActiveCatId] = useState<string>("languages");
  const activeCategory = categories.find(c => c.id === activeCatId) || categories[0];
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(activeCategory.items[0]);

  const handleCategoryChange = (catId: string) => {
    setActiveCatId(catId);
    const targetCat = categories.find(c => c.id === catId) || categories[0];
    setSelectedSkill(targetCat.items[0]);
  };

  return (
    <div className="w-full bg-[#151922] border border-[#202634] rounded-xl p-5 md:p-6 shadow-xl space-y-6">
      
      {/* Category selector buttons */}
      <div className="flex flex-wrap gap-2 border-b border-[#202634]/60 pb-4">
        {categories.map(cat => {
          const isActive = cat.id === activeCatId;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-2 text-xs font-heading font-bold uppercase rounded border transition-all flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#10141d] border-[#1FA4D3] text-[#1FA4D3]"
                  : "bg-[#0B0E14]/50 border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3]/50 hover:text-white"
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Main split dashboard: Skills list vs Detailed Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left: Category Skills List */}
        <div className="md:col-span-5 space-y-2">
          <span className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block mb-3">
            Competencies in {activeCategory.name}
          </span>
          {activeCategory.items.map((skill, idx) => {
            const isSkillSelected = skill.name === selectedSkill.name;
            return (
              <button
                key={idx}
                onClick={() => setSelectedSkill(skill)}
                className={`w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between ${
                  isSkillSelected
                    ? "bg-[#0B0E14] border-[#1FA4D3] text-[#F5F7FA]"
                    : "bg-[#151922] border-[#202634]/60 text-[#A3A9B8] hover:border-[#1FA4D3]/30 hover:text-white"
                }`}
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono-custom font-bold">{skill.name}</div>
                  <div className="text-[10px] opacity-75">{skill.experience}</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[10px] font-mono-custom font-bold text-[#1FA4D3]">{skill.confidence}%</div>
                    <div className="w-16 bg-neutral-800 h-1.5 rounded-full overflow-hidden mt-0.5">
                      <div 
                        className="bg-[#1FA4D3] h-full" 
                        style={{ width: `${skill.confidence}%` }}
                      />
                    </div>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSkillSelected ? "rotate-90 text-[#1FA4D3]" : "text-neutral-600"}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Skill Detail card */}
        <div className="md:col-span-7 bg-[#0B0E14] border border-[#202634] p-5 md:p-6 rounded-xl flex flex-col justify-between space-y-4">
          
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] font-mono-custom text-[#C38A3A] uppercase tracking-widest font-semibold block">
                  SKILL DOSSIER
                </span>
                <h4 className="font-heading font-bold text-xl text-white mt-1">
                  {selectedSkill.name}
                </h4>
              </div>
              
              <div className="bg-[#151922] border border-[#202634] px-3 py-1.5 rounded-lg text-center font-mono-custom">
                <div className="text-[8px] text-[#A3A9B8] uppercase">Confidence</div>
                <div className="text-sm font-bold text-[#1FA4D3]">{selectedSkill.confidence}%</div>
              </div>
            </div>

            <p className="text-xs text-[#A3A9B8] leading-relaxed">
              {selectedSkill.description}
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#202634]/60">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-custom text-white uppercase">
              <Zap className="w-3.5 h-3.5 text-[#C38A3A]" />
              <span>Applied In Projects & Environments</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {selectedSkill.relatedProjects.map((p, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-[#151922] border border-[#202634] text-[10px] font-mono-custom text-[#A3A9B8] hover:text-[#1FA4D3] transition-colors"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
