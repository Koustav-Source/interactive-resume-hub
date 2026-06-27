import React, { useState } from "react";
import { Briefcase, GraduationCap, ChevronLeft, ChevronRight, CheckCircle2, Award } from "lucide-react";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "../utils/data";

interface TimelineEvent {
  id: string;
  type: "work" | "education";
  title: string;
  subtitle: string;
  period: string;
  details: string[];
  skills: string[];
  metrics?: string;
}

export const ExperienceTimeline: React.FC = () => {
  const timelineEvents: TimelineEvent[] = [
    {
      id: "techgen",
      type: "work",
      title: "Founder & Lead Software Developer",
      subtitle: "The TechGen (Student Tech Initiative)",
      period: "2025 - Present",
      details: EXPERIENCE_DATA[0].highlights,
      skills: EXPERIENCE_DATA[0].skillsGained,
      metrics: "Led 5+ Student Developers"
    },
    {
      id: "inamigos",
      type: "work",
      title: "Full Stack Developer Intern",
      subtitle: "InAmigos Foundation",
      period: "Winter / Spring 2025",
      details: EXPERIENCE_DATA[1].highlights,
      skills: EXPERIENCE_DATA[1].skillsGained,
      metrics: "Optimized 3 Production REST APIs"
    },
    {
      id: "snu",
      type: "education",
      title: "B.Tech in Computer Science (Core)",
      subtitle: EDUCATION_DATA.institution,
      period: EDUCATION_DATA.period,
      details: [
        `Enrolled in CSE core undergraduate study with a continuous CGPA of ${EDUCATION_DATA.cgpa} and SGPA of ${EDUCATION_DATA.sgpa}.`,
        "Rigorous core coursework including: " + EDUCATION_DATA.coursework.join(", ") + "."
      ],
      skills: ["Data Structures", "Algorithms", "OOPs", "DBMS", "Java", "SQL"],
      metrics: `CGPA: ${EDUCATION_DATA.cgpa} | SGPA: ${EDUCATION_DATA.sgpa}`
    },
    {
      id: "collegetips",
      type: "work",
      title: "Content Creator Intern",
      subtitle: "CollegeTips",
      period: "Spring 2024",
      details: EXPERIENCE_DATA[2].highlights,
      skills: EXPERIENCE_DATA[2].skillsGained,
      metrics: "Enhanced Student Engagement"
    }
  ];

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeEvent = timelineEvents[activeIdx];

  const stepForward = () => {
    setActiveIdx(prev => (prev < timelineEvents.length - 1 ? prev + 1 : prev));
  };

  const stepBackward = () => {
    setActiveIdx(prev => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="w-full bg-[#151922] border border-[#202634] rounded-xl p-6 shadow-xl space-y-6">
      
      {/* Horizontal Cinematic Node Controller */}
      <div className="relative">
        {/* Connector Line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#202634] -translate-y-1/2 z-0" />
        
        {/* Active travel highlight bar */}
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-[#1FA4D3] -translate-y-1/2 transition-all duration-500 z-0"
          style={{ width: `${(activeIdx / (timelineEvents.length - 1)) * 100}%` }}
        />

        {/* Nodes */}
        <div className="relative flex justify-between items-center z-10">
          {timelineEvents.map((event, idx) => {
            const isSelected = idx === activeIdx;
            const isCompleted = idx < activeIdx;
            
            return (
              <button
                key={event.id}
                onClick={() => setActiveIdx(idx)}
                className="flex flex-col items-center focus:outline-none group"
              >
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isSelected
                      ? "bg-[#0B0E14] border-[#1FA4D3] shadow-[0_0_15px_rgba(31,164,211,0.4)] text-[#1FA4D3] scale-110"
                      : isCompleted
                      ? "bg-[#1FA4D3] border-[#1FA4D3] text-black"
                      : "bg-[#151922] border-[#202634] text-[#A3A9B8] group-hover:border-[#1FA4D3]/50 group-hover:text-white"
                  }`}
                >
                  {event.type === "work" ? (
                    <Briefcase className="w-4 h-4" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>
                
                {/* Micro Meta-info */}
                <div className="hidden sm:block absolute mt-12 text-center">
                  <div className={`text-[10px] font-mono-custom font-bold ${isSelected ? "text-[#1FA4D3]" : "text-neutral-500"}`}>
                    {event.period}
                  </div>
                  <div className={`text-[9px] truncate max-w-[100px] mt-0.5 ${isSelected ? "text-white" : "text-neutral-600"}`}>
                    {event.title.split(" ")[0]}...
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spacer for horizontal labels on desktop */}
      <div className="hidden sm:block h-6" />

      {/* Cinematic Detailed Node Board */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#0B0E14] border border-[#202634] rounded-xl p-5 md:p-6 transition-all duration-500">
        
        {/* Left column: Quick Stats & Navigation */}
        <div className="md:col-span-4 space-y-4 border-b md:border-b-0 md:border-r border-[#202634] pb-4 md:pb-0 md:pr-6 flex flex-col justify-between">
          <div className="space-y-2.5">
            <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold">
              TIMELINE LANDMARK 0{activeIdx + 1}
            </span>
            <h4 className="font-heading font-bold text-lg text-white">
              {activeEvent.title}
            </h4>
            <p className="text-xs text-[#1FA4D3] font-semibold">
              {activeEvent.subtitle}
            </p>
            <div className="text-[11px] font-mono-custom text-[#A3A9B8] bg-[#151922] border border-[#202634] px-2.5 py-1.5 rounded flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#C38A3A]" />
              <span>{activeEvent.period}</span>
            </div>
          </div>

          {activeEvent.metrics && (
            <div className="bg-[#151922] border border-[#202634] p-3 rounded-lg text-center mt-3">
              <div className="text-[8px] font-mono-custom text-[#A3A9B8] uppercase">KEY IMPACT METRIC</div>
              <div className="text-xs font-bold font-heading text-[#C38A3A] mt-0.5">{activeEvent.metrics}</div>
            </div>
          )}

          {/* Sequential step navigators */}
          <div className="flex gap-2 mt-4 pt-2">
            <button
              onClick={stepBackward}
              disabled={activeIdx === 0}
              className={`p-1.5 rounded border transition-colors ${
                activeIdx === 0
                  ? "border-[#202634] text-neutral-700 cursor-not-allowed"
                  : "border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3] hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={stepForward}
              disabled={activeIdx === timelineEvents.length - 1}
              className={`flex-1 py-1.5 px-3 rounded border text-xs font-mono-custom uppercase transition-colors flex items-center justify-center gap-1.5 ${
                activeIdx === timelineEvents.length - 1
                  ? "border-[#202634] text-neutral-700 cursor-not-allowed"
                  : "border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3] hover:text-white"
              }`}
            >
              Next Landmark
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right column: Highlights & Competencies gained */}
        <div className="md:col-span-8 space-y-5">
          <div className="space-y-3">
            <span className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block">
              Core Responsibilities & Milestones
            </span>
            <div className="space-y-2.5">
              {activeEvent.details.map((detail, index) => (
                <div key={index} className="flex gap-2.5 items-start text-xs text-[#A3A9B8] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA4D3] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-[#202634]/60 pt-4">
            <span className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block">
              Skills & Proficiencies Leveraged
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeEvent.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 rounded bg-[#151922] border border-[#202634] text-[10px] font-mono-custom text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
