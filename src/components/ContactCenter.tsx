import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Printer, AlertTriangle, Sparkles } from "lucide-react";
import { EDUCATION_DATA } from "../utils/data";

interface FormState {
  name: string;
  email: string;
  category: string;
  message: string;
}

const playSubmitSound = (success = true) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = success ? "sine" : "sawtooth";
    osc.frequency.setValueAtTime(success ? 523.25 : 180, audioCtx.currentTime); // C5 or buzz
    if (success) {
      osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.3); // Sweep up to C6
    }
    
    gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.35);
  } catch (e) {}
};

export const ContactCenter: React.FC = () => {
  // Message Form States
  const [form, setForm] = useState<FormState>({ name: "", email: "", category: "Full-Stack Dev", message: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Resume Customizer states
  const [resumeSection, setResumeSection] = useState<"ALL" | "EXPERIENCE" | "EDUCATION" | "SKILLS">("ALL");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<FormState> = {};
    
    if (!form.name.trim()) newErrors.name = "Identification name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Valid coordinate email is required.";
    if (!form.message.trim() || form.message.length < 10) newErrors.message = "Message must be at least 10 characters.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      playSubmitSound(false);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      playSubmitSound(true);
      setForm({ name: "", email: "", category: "Full-Stack Dev", message: "" });
    }, 1200);
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Column 1 (span 5): Contact Form & Direct Handles */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Direct coordinate details */}
        <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl space-y-4">
          <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold block">
            DIRECT COORDINATES
          </span>

          <div className="space-y-3 font-mono-custom text-xs">
            <div className="flex items-center gap-3 text-[#A3A9B8]">
              <div className="w-8 h-8 rounded bg-[#0B0E14] border border-[#202634] flex items-center justify-center text-[#1FA4D3]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[9px] text-neutral-500">EMAIL OUTLET</div>
                <a href="mailto:k2006.royals@gmail.com" className="text-white hover:text-[#1FA4D3] font-bold">
                  k2006.royals@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[#A3A9B8]">
              <div className="w-8 h-8 rounded bg-[#0B0E14] border border-[#202634] flex items-center justify-center text-[#1FA4D3]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[9px] text-neutral-500">PHONE TERMINAL</div>
                <a href="tel:+917980901278" className="text-white hover:text-[#1FA4D3] font-bold">
                  +91 7980901278
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[#A3A9B8]">
              <div className="w-8 h-8 rounded bg-[#0B0E14] border border-[#202634] flex items-center justify-center text-[#1FA4D3]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[9px] text-neutral-500">GEOGRAPHIC NODES</div>
                <span className="text-white font-semibold">Kolkata, West Bengal, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Delivery Form */}
        <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
          <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold block mb-4">
            SECURE ROUTE MESSAGE
          </span>

          {isSuccess ? (
            <div className="text-center py-8 space-y-3 bg-[#0B0E14] border border-emerald-500/30 p-5 rounded-xl animate-fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="font-heading font-bold text-sm text-white">MESSAGE DELIVERED SUCCESSFULLY</h4>
              <p className="text-xs text-[#A3A9B8] max-w-[220px] mx-auto">
                Koustav's OS telemetry packet has successfully registered your transmission. Expect a callback within 12 hours.
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-4 px-3.5 py-1.5 rounded border border-[#202634] text-[10px] font-mono-custom uppercase text-[#A3A9B8] hover:text-[#1FA4D3] hover:border-[#1FA4D3]"
              >
                Send Another Packet
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block mb-1">
                  Sender Name / Identifier
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Founder at Vercel"
                  className={`w-full px-3 py-2 rounded bg-[#0B0E14] border text-xs text-white outline-none font-mono-custom placeholder-neutral-700 ${
                    errors.name ? "border-red-500" : "border-[#202634] focus:border-[#1FA4D3]"
                  }`}
                />
                {errors.name && (
                  <div className="flex items-center gap-1 text-[10px] text-red-400 mt-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block mb-1">
                  Inquiry Coordinates (Email)
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="e.g. founder@domain.com"
                  className={`w-full px-3 py-2 rounded bg-[#0B0E14] border text-xs text-white outline-none font-mono-custom placeholder-neutral-700 ${
                    errors.email ? "border-red-500" : "border-[#202634] focus:border-[#1FA4D3]"
                  }`}
                />
                {errors.email && (
                  <div className="flex items-center gap-1 text-[10px] text-red-400 mt-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block mb-1">
                  Service/Project Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded bg-[#0B0E14] border border-[#202634] text-xs text-[#A3A9B8] outline-none font-mono-custom"
                >
                  <option value="Full-Stack Dev">Enterprise Web App Dev</option>
                  <option value="Frontend Optimization">Frontend / Canvas Motion</option>
                  <option value="Backend Integration">REST APIs / Database Modeling</option>
                  <option value="Mentorship">Technical Consultation</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block mb-1">
                  Structural Message Requirements
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe your tech stack, timeline boundaries, or interview coordination details..."
                  className={`w-full px-3 py-2 rounded bg-[#0B0E14] border text-xs text-white outline-none font-mono-custom placeholder-neutral-700 resize-none ${
                    errors.message ? "border-red-500" : "border-[#202634] focus:border-[#1FA4D3]"
                  }`}
                />
                {errors.message && (
                  <div className="flex items-center gap-1 text-[10px] text-red-400 mt-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded bg-[#1FA4D3] text-black font-heading font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>DISPATCHING PACKETS...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Dispatch Secure Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Column 2 (span 7): High-Fidelity Print-Optimized Resume Viewer */}
      <div className="lg:col-span-7 bg-[#151922] border border-[#202634] rounded-xl p-5 md:p-6 shadow-xl flex flex-col justify-between">
        
        {/* Customized controller header */}
        <div className="flex flex-wrap gap-4 justify-between items-center border-b border-[#202634]/60 pb-4 mb-4">
          <div>
            <span className="text-[10px] font-mono-custom text-[#C38A3A] tracking-wider uppercase font-semibold block">
              DYNAMIC HIGH-FIDELITY RESUME VIEW
            </span>
            <h3 className="font-heading font-bold text-sm text-[#F5F7FA] mt-0.5">
              Strictly Factual Career Dossier
            </h3>
          </div>

          <div className="flex gap-2">
            <button
              onClick={triggerPrint}
              className="px-3 py-1.5 rounded bg-[#0B0E14] border border-[#202634] hover:border-[#1FA4D3] text-xs font-mono-custom text-[#A3A9B8] hover:text-white transition-colors flex items-center gap-1.5"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save
            </button>
          </div>
        </div>

        {/* Dynamic section toggles */}
        <div className="flex flex-wrap gap-1.5 mb-4 border-b border-[#202634]/30 pb-3">
          {["ALL", "EXPERIENCE", "EDUCATION", "SKILLS"].map((sect) => (
            <button
              key={sect}
              onClick={() => setResumeSection(sect as any)}
              className={`px-2.5 py-1 text-[9px] font-mono-custom uppercase rounded border transition-all ${
                resumeSection === sect
                  ? "bg-[#1FA4D3]/10 border-[#1FA4D3] text-[#1FA4D3] font-bold"
                  : "bg-[#0B0E14]/40 border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3]/30 hover:text-white"
              }`}
            >
              {sect}
            </button>
          ))}
        </div>

        {/* The CV Document Slate */}
        <div id="print-resume-area" className="bg-[#0B0E14] border border-[#202634] p-5 rounded-lg text-xs leading-relaxed select-text space-y-5 shadow-inner">
          {/* Header */}
          <div className="border-b border-[#202634] pb-4 flex justify-between items-start">
            <div>
              <h4 className="font-heading font-extrabold text-lg text-white">KOUSTAV DEY</h4>
              <div className="text-[10px] font-mono-custom text-[#1FA4D3] font-bold">SOFTWARE ENGINEER // FULL-STACK ARCHITECT</div>
              <p className="text-[10px] text-[#A3A9B8] mt-1">B/22, Rabindra Pally, Baghajatin, Kolkata - 700086</p>
            </div>
            
            <div className="text-right font-mono-custom text-[9px] text-[#A3A9B8] space-y-0.5">
              <div>k2006.royals@gmail.com</div>
              <div>+91 7980901278</div>
              <div>github.com/Koustav-Source</div>
            </div>
          </div>

          {/* About Me summary */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono-custom text-[#C38A3A] font-bold uppercase tracking-wider block">
              [ABOUT CORE OBJECTIVE]
            </span>
            <p className="text-[#A3A9B8] text-[11px]">
              Computer Science undergraduate with experience in full-stack web development, Java programming, and AI-powered applications. Skilled in building scalable software solutions using React, Node.js, Java, and modern web technologies. Passionate about data structures, algorithms, and solving complex engineering problems.
            </p>
          </div>

          {/* Experience Section */}
          {(resumeSection === "ALL" || resumeSection === "EXPERIENCE") && (
            <div className="space-y-3.5 pt-1">
              <span className="text-[10px] font-mono-custom text-[#C38A3A] font-bold uppercase tracking-wider block">
                [EXPERIENCE METRICS]
              </span>
              
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-heading font-bold text-white text-xs">Founder & Lead Software Developer</span>
                    <span className="font-mono-custom text-[9px] text-[#A3A9B8]">2025 - Present</span>
                  </div>
                  <div className="text-[10px] text-[#1FA4D3] font-semibold mb-1">The TechGen (Student Tech Initiative)</div>
                  <ul className="list-disc pl-4 text-[10px] text-[#A3A9B8] space-y-1">
                    <li>Founded and led student-driven software development initiative focused on collaborative project building and practical engineering experience.</li>
                    <li>Coordinated development workflows using Git and Agile methodologies across multiple contributors.</li>
                    <li>Mentored student developers on frontend development, version control, and project deployment.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-heading font-bold text-white text-xs">Full Stack Developer Intern</span>
                    <span className="font-mono-custom text-[9px] text-[#A3A9B8]">3 Months (2025)</span>
                  </div>
                  <div className="text-[10px] text-[#1FA4D3] font-semibold mb-1">InAmigos Foundation</div>
                  <ul className="list-disc pl-4 text-[10px] text-[#A3A9B8] space-y-1">
                    <li>Developed responsive frontend interfaces using React.js and JavaScript.</li>
                    <li>Integrated backend APIs and optimized database interactions for improved application responsiveness.</li>
                    <li>Participated in testing and deployment activities to ensure software reliability.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Education Section */}
          {(resumeSection === "ALL" || resumeSection === "EDUCATION") && (
            <div className="space-y-2 pt-1 border-t border-[#202634]/60">
              <span className="text-[10px] font-mono-custom text-[#C38A3A] font-bold uppercase tracking-wider block">
                [ACADEMIC DEGREES]
              </span>

              <div>
                <div className="flex justify-between items-baseline">
                  <span className="font-heading font-bold text-white text-xs">Bachelor of Technology, CSE (Core)</span>
                  <span className="font-mono-custom text-[9px] text-[#A3A9B8]">2024 - 2028</span>
                </div>
                <div className="text-[10px] text-[#1FA4D3] font-semibold">Sister Nivedita University</div>
                <div className="text-[10px] text-[#A3A9B8] mt-1">
                  CGPA: <strong className="text-white">{EDUCATION_DATA.cgpa}</strong> | SGPA: <strong className="text-white">{EDUCATION_DATA.sgpa}</strong>
                </div>
                <p className="text-[10px] text-[#A3A9B8] mt-0.5">
                  Relevant Coursework: Data Structures and Algorithms, OOPs, Database Management Systems (DBMS), Software Engineering, Operating Systems.
                </p>
              </div>
            </div>
          )}

          {/* Skills Section */}
          {(resumeSection === "ALL" || resumeSection === "SKILLS") && (
            <div className="space-y-2 pt-1 border-t border-[#202634]/60">
              <span className="text-[10px] font-mono-custom text-[#C38A3A] font-bold uppercase tracking-wider block">
                [CORE TECHNICAL CAPABILITY MATRIX]
              </span>
              
              <div className="grid grid-cols-2 gap-3 text-[10px] text-[#A3A9B8]">
                <div>
                  <span className="text-white font-semibold">Languages & Core:</span> Java, JavaScript, Python, SQL, DSA, OOP
                </div>
                <div>
                  <span className="text-white font-semibold">Frontend & Stack:</span> React.js, HTML5, CSS3, Tailwind CSS, Canvas API
                </div>
                <div>
                  <span className="text-white font-semibold">Backend & Control:</span> Node.js, Express, REST APIs, Git & GitHub, DBMS
                </div>
                <div>
                  <span className="text-white font-semibold">Academic Depth:</span> System Design, Normalization models, Agile
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-4 bg-[#0B0E14] border border-[#202634] p-3 rounded-lg flex items-center justify-between text-[11px] font-mono-custom text-[#A3A9B8]">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#C38A3A]" />
            ATS-COMPLIANCE SECURED
          </span>
          <span className="text-white font-bold">2026 DIGITAL COPY</span>
        </div>

      </div>

    </div>
  );
};
