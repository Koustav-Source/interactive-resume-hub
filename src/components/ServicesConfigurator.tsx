import React, { useState } from "react";
import { Sparkles, DollarSign, PenTool, Code, Server, HelpCircle, ArrowRight } from "lucide-react";

interface ServiceItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  basePrice: number; // per hour or base
  unitLabel: string;
  desc: string;
  points: string[];
}

export const ServicesConfigurator: React.FC = () => {
  const services: ServiceItem[] = [
    {
      id: "fullstack",
      name: "Enterprise Web Development",
      icon: <Code className="w-5 h-5" />,
      basePrice: 45,
      unitLabel: "hr",
      desc: "Full-stack client-server solutions designed for premium performance, offline resilience, and interactive visual polish.",
      points: [
        "Highly-optimized React frontends",
        "Stateless secure RESTful APIs",
        "Database modeling (MongoDB & Relational DBMS)",
        "Mobile-first adaptive layouts"
      ]
    },
    {
      id: "frontend",
      name: "Frontend Optimization & Canvas UI",
      icon: <PenTool className="w-5 h-5" />,
      basePrice: 40,
      unitLabel: "hr",
      desc: "Upgrading legacy web portals to premium-feel products with high-speed rendering pipelines, canvas grids, and custom motion.",
      points: [
        "Eliminating Layout Shifts (CLS)",
        "60 FPS Canvas & Interactive maps",
        "Sleek UI/UX design systems matching Apple standards",
        "Search Engine Optimization (SEO) & structured schemas"
      ]
    },
    {
      id: "backend",
      name: "Scalable API & Database Engineering",
      icon: <Server className="w-5 h-5" />,
      basePrice: 45,
      unitLabel: "hr",
      desc: "Robust backends delivering secure, low-latency JSON pipelines and relational constraints.",
      points: [
        "Node.js & Express servers",
        "Strict normalizations (1NF, 2NF, 3NF)",
        "Advanced index triggers for quick queries",
        "Secure auth schemas and error handlers"
      ]
    },
    {
      id: "consulting",
      name: "Technical Consulting & Mentorship",
      icon: <HelpCircle className="w-5 h-5" />,
      basePrice: 35,
      unitLabel: "hr",
      desc: "Direct architectural consultation, code refactoring audits, and team mentoring for student developers or early startups.",
      points: [
        "Agile project sprint setups",
        "Data structures and algorithms review",
        "Collaborative Git workflow orchestration",
        "Performance and security testing advice"
      ]
    }
  ];

  const [selectedServiceId, setSelectedServiceId] = useState<string>("fullstack");
  const [projectHours, setProjectHours] = useState<number>(40);
  const [requiresDesign, setRequiresDesign] = useState<boolean>(true);
  const [requiresMaintenance, setRequiresMaintenance] = useState<boolean>(false);

  const activeService = services.find(s => s.id === selectedServiceId) || services[0];

  // Dynamic cost math
  const calculateTotalCost = () => {
    let price = activeService.basePrice * projectHours;
    if (requiresDesign) price += 350; // flat charge for UI design
    if (requiresMaintenance) price += 180; // flat charge for maintenance/updates
    return price;
  };

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProjectHours(Number(e.target.value));
  };

  return (
    <div className="w-full bg-[#151922] border border-[#202634] rounded-xl p-5 md:p-6 shadow-xl space-y-6">
      
      {/* Introduction text */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#202634]/60 pb-4">
        <div>
          <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold block">
            PREMIUM ENGINEERING SOLUTIONS
          </span>
          <h3 className="font-heading font-bold text-lg text-[#F5F7FA] mt-0.5">
            Select & Configure Your Product Requirement
          </h3>
        </div>
        <div className="text-[10px] font-mono-custom text-[#A3A9B8] bg-[#0B0E14] px-3 py-1.5 rounded border border-[#202634]">
          ENG_ESTIMATOR_v1.0
        </div>
      </div>

      {/* Services Grid Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map(s => {
          const isSelected = s.id === selectedServiceId;
          return (
            <div
              key={s.id}
              onClick={() => setSelectedServiceId(s.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? "bg-[#0B0E14] border-[#1FA4D3] shadow-[0_0_15px_rgba(31,164,211,0.1)]"
                  : "bg-[#151922] border-[#202634]/60 hover:border-[#1FA4D3]/30"
              }`}
            >
              <div className="space-y-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isSelected ? "bg-[#1FA4D3]/10 text-[#1FA4D3]" : "bg-[#0B0E14] text-[#A3A9B8]"
                }`}>
                  {s.icon}
                </div>
                <h4 className="font-heading font-bold text-sm text-white">{s.name}</h4>
                <p className="text-[11px] text-[#A3A9B8] leading-relaxed line-clamp-3">{s.desc}</p>
              </div>

              <div className="pt-2 border-t border-[#202634]/60 flex items-center justify-between text-[11px] font-mono-custom text-[#A3A9B8]">
                <span>BASE RATE:</span>
                <span className="text-white font-bold">${s.basePrice}/{s.unitLabel}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Estimator Configuration Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#0B0E14] border border-[#202634] p-5 md:p-6 rounded-xl">
        
        {/* Sliders and Toggles Column */}
        <div className="md:col-span-7 space-y-5">
          <span className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block">
            Configure Project Boundaries
          </span>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-custom">
              <span className="text-[#A3A9B8]">ESTIMATED WORK HOURS:</span>
              <span className="text-[#1FA4D3] font-bold">{projectHours} HOURS</span>
            </div>
            <input
              type="range"
              min="10"
              max="160"
              value={projectHours}
              onChange={handleHoursChange}
              className="w-full h-1 bg-[#151922] rounded-lg appearance-none cursor-pointer accent-[#1FA4D3]"
            />
            <div className="flex justify-between text-[8px] font-mono-custom text-neutral-600">
              <span>MIN TASK (10H)</span>
              <span>MEDIUM RETAINER (80H)</span>
              <span>LARGE BUILD (160H)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <label className="flex items-center gap-3 bg-[#151922] border border-[#202634]/80 p-3 rounded-lg cursor-pointer select-none">
              <input
                type="checkbox"
                checked={requiresDesign}
                onChange={() => setRequiresDesign(!requiresDesign)}
                className="w-4 h-4 rounded border-neutral-700 bg-neutral-900 text-[#1FA4D3] focus:ring-0 cursor-pointer"
              />
              <div>
                <span className="text-xs font-heading font-bold text-white block">Full UI/UX Custom Design</span>
                <span className="text-[10px] text-[#A3A9B8]">Adds bespoke vector style (+ $350)</span>
              </div>
            </label>

            <label className="flex items-center gap-3 bg-[#151922] border border-[#202634]/80 p-3 rounded-lg cursor-pointer select-none">
              <input
                type="checkbox"
                checked={requiresMaintenance}
                onChange={() => setRequiresMaintenance(!requiresMaintenance)}
                className="w-4 h-4 rounded border-neutral-700 bg-neutral-900 text-[#1FA4D3] focus:ring-0 cursor-pointer"
              />
              <div>
                <span className="text-xs font-heading font-bold text-white block">Post-Launch Support</span>
                <span className="text-[10px] text-[#A3A9B8]">1 month of optimization (+ $180)</span>
              </div>
            </label>
          </div>
        </div>

        {/* Cost Summary Column */}
        <div className="md:col-span-5 bg-[#151922] border border-[#202634] p-5 rounded-lg flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-[9px] font-mono-custom text-[#C38A3A] uppercase tracking-widest font-semibold block">
              ESTIMATED PROJECT COST
            </span>

            <div className="flex items-baseline gap-1">
              <DollarSign className="w-5 h-5 text-[#1FA4D3]" />
              <span className="text-3xl font-heading font-extrabold text-[#F5F7FA]">
                {calculateTotalCost()}
              </span>
              <span className="text-xs font-mono-custom text-[#A3A9B8]">USD</span>
            </div>

            <p className="text-[10px] text-[#A3A9B8] leading-relaxed">
              Based on a rate of <span className="text-[#1FA4D3]">${activeService.basePrice}/hr</span> for {activeService.name}. Includes all structural tests and responsive checks.
            </p>
          </div>

          <div className="pt-4 border-t border-[#202634]/60 space-y-2">
            <div className="text-[9px] font-mono-custom text-[#A3A9B8] uppercase">Scope of Work Elements:</div>
            <ul className="space-y-1">
              {activeService.points.slice(0, 3).map((pt, idx) => (
                <li key={idx} className="text-[10px] text-white flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#C38A3A]" />
                  {pt}
                </li>
              ))}
            </ul>

            <a
              href="#contact-zone"
              className="mt-4 w-full py-2 px-3 rounded bg-[#1FA4D3] text-black font-heading font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-1.5"
            >
              Lock in Estimate
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};
