import { useState, useEffect } from "react";
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  Briefcase, 
  Database, 
  HelpCircle, 
  Award, 
  BookOpen, 
  ShieldAlert, 
  Radio, 
  MapPin, 
  Clock, 
  Sparkles, 
  Menu, 
  X, 
  ChevronRight, 
  Info,
  Sliders
} from "lucide-react";

// Sub-components
import { HolographicTable } from "./components/HolographicTable";
import { ProjectsZone } from "./components/ProjectsZone";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { SkillsNetwork } from "./components/SkillsNetwork";
import { ServicesConfigurator } from "./components/ServicesConfigurator";
import { Terminal } from "./components/Terminal";
import { CertificatesGallery } from "./components/CertificatesGallery";
import { BlogJournal } from "./components/BlogJournal";
import { SecretGame } from "./components/SecretGame";
import { ContactCenter } from "./components/ContactCenter";

// Factual details
import { EDUCATION_DATA } from "./utils/data";

// Web Audio sound generator
const playTone = (freq: number, type: OscillatorType = "sine", duration = 0.08) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
};

export default function App() {
  const [activeZone, setActiveZone] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [utcTime, setUtcTime] = useState<string>("");
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);

  // Dev mode activated by Konami code
  const [devModeActive, setDevModeActive] = useState<boolean>(false);
  const [, setKonamiCode] = useState<string[]>([]);
  const konamiSequence = [
    "ArrowUp", "ArrowUp", 
    "ArrowDown", "ArrowDown", 
    "ArrowLeft", "ArrowRight", 
    "ArrowLeft", "ArrowRight", 
    "KeyB", "KeyA"
  ];

  // Live clock ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // IST is UTC+5:30
      const istOptions = { timeZone: "Asia/Kolkata", hour12: false, hour: "2-digit" as const, minute: "2-digit" as const, second: "2-digit" as const };
      setCurrentTime(now.toLocaleTimeString("en-US", istOptions));
      
      const utcOptions = { timeZone: "UTC", hour12: false, hour: "2-digit" as const, minute: "2-digit" as const, second: "2-digit" as const };
      setUtcTime(now.toLocaleTimeString("en-US", utcOptions));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard listeners: Konami code & Alt Jumps
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      // 1. Konami Code Listener
      const code = e.code;
      setKonamiCode(prev => {
        const next = [...prev, code];
        // match sub-sequence
        const sliced = next.slice(-konamiSequence.length);
        const isMatch = sliced.every((val, idx) => val === konamiSequence[idx]);
        
        if (isMatch) {
          setDevModeActive(curr => {
            const nextState = !curr;
            if (nextState) {
              playTone(880, "sawtooth", 0.4);
              setTimeout(() => playTone(1200, "sawtooth", 0.2), 120);
            } else {
              playTone(440, "sine", 0.2);
            }
            return nextState;
          });
          return [];
        }
        return next.slice(-20); // cap history size
      });

      // 2. Alt-Key teleport shortcuts
      if (e.altKey) {
        switch (e.key.toLowerCase()) {
          case "t":
            e.preventDefault();
            changeZone("terminal");
            break;
          case "g":
            e.preventDefault();
            changeZone("secret");
            break;
          case "r":
            e.preventDefault();
            changeZone("contact");
            const cvArea = document.getElementById("print-resume-area");
            if (cvArea) cvArea.scrollIntoView({ behavior: "smooth" });
            break;
          case "h":
            e.preventDefault();
            changeZone("home");
            break;
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, []);

  const changeZone = (zoneId: string) => {
    setActiveZone(zoneId);
    setMobileMenuOpen(false);
    playTone(550, "sine", 0.06);
  };

  const zones = [
    { id: "home", label: "01. Command Center", icon: <Radio className="w-3.5 h-3.5" /> },
    { id: "projects", label: "02. Case Studies", icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: "experience", label: "03. Career Timeline", icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: "skills", label: "04. Tech Matrix", icon: <Database className="w-3.5 h-3.5" /> },
    { id: "services", label: "05. Configurator", icon: <HelpCircle className="w-3.5 h-3.5" /> },
    { id: "terminal", label: "06. Dev Terminal", icon: <TerminalIcon className="w-3.5 h-3.5" /> },
    { id: "certificates", label: "07. Credentials", icon: <Award className="w-3.5 h-3.5" /> },
    { id: "blog", label: "08. Engineering Journal", icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: "secret", label: "09. Secret Defender", icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    { id: "contact", label: "10. Resume & Contact", icon: <Sparkles className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-[#F5F7FA] bg-grid-cyber selection:bg-[#1FA4D3]/30 selection:text-white pb-12 flex flex-col justify-between">
      
      {/* Dynamic Dev Mode overlay notification banner */}
      {devModeActive && (
        <div className="bg-[#C38A3A] text-black font-mono-custom text-[10px] py-1 text-center font-bold tracking-widest animate-pulse flex items-center justify-center gap-1.5 z-50 sticky top-0">
          <Sliders className="w-3 h-3 animate-spin" />
          <span>ADVANCED DIAGNOSTIC DEVELOPER MODE ENABLED // HIGH-FREQUENCY OVERRIDES RECOGNIZED</span>
        </div>
      )}

      {/* Top Glass HUD Header bar */}
      <header className="sticky top-0 z-40 bg-glass border-b border-[#202634] px-4 md:px-8 py-3.5 flex items-center justify-between">
        
        {/* Brand identity */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#151922] border border-[#1FA4D3]/40 flex items-center justify-center text-[#1FA4D3]">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-heading font-extrabold tracking-wide text-white uppercase flex items-center gap-1.5">
              KOUSTAV DEY
              <span className="text-[8px] font-mono-custom bg-[#C38A3A]/10 border border-[#C38A3A]/40 text-[#C38A3A] px-1 rounded">
                CSE
              </span>
            </div>
            <div className="text-[9px] font-mono-custom text-[#A3A9B8]">
              SYS_TELEMETRY // COORDINATES_ALIVE
            </div>
          </div>
        </div>

        {/* Live coordinate clocks - Desktop */}
        <div className="hidden lg:flex items-center gap-6 font-mono-custom text-[10px] text-[#A3A9B8]">
          <div className="flex items-center gap-1.5 border-r border-[#202634] pr-5">
            <MapPin className="w-3.5 h-3.5 text-[#C38A3A]" />
            <span>KOLKATA, IN // {currentTime || "00:00:00"} IST</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#1FA4D3]" />
            <span>SYSTEM // {utcTime || "00:00:00"} UTC</span>
          </div>
        </div>

        {/* Action Triggers / Shortcut helper */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#151922] border border-[#202634] text-[10px] font-mono-custom text-[#A3A9B8] hover:text-white transition-colors"
          >
            <Info className="w-3 h-3 text-[#1FA4D3]" />
            Shortcuts [Alt]
          </button>

          {/* Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded border border-[#202634] text-[#A3A9B8] hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </header>

      {/* Navigation HUD Ribbon - Left pinned on desktop, dropdown on mobile */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT NAV PANEL (Desk: Span 3) */}
        <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-20">
          
          {/* Section Indicator Breadcrumbs */}
          <div className="bg-[#151922] border border-[#202634] p-4 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-[8px] font-mono-custom text-neutral-500 uppercase">ACTIVE COCKPIT SECTION</div>
              <div className="text-xs font-heading font-bold text-[#1FA4D3] flex items-center gap-1 mt-0.5">
                {zones.find(z => z.id === activeZone)?.label.toUpperCase()}
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          {/* Desktop HUD Zone selectors */}
          <nav className="hidden lg:block bg-[#151922] border border-[#202634] rounded-xl overflow-hidden divide-y divide-[#202634]/60">
            {zones.map((zone) => {
              const isActive = zone.id === activeZone;
              return (
                <button
                  key={zone.id}
                  onClick={() => changeZone(zone.id)}
                  className={`w-full text-left px-4 py-3 text-xs font-heading font-semibold uppercase tracking-wider flex items-center justify-between transition-all ${
                    isActive 
                      ? "bg-[#0B0E14] text-[#1FA4D3] border-l-2 border-[#1FA4D3] pl-5" 
                      : "text-[#A3A9B8] hover:text-white hover:bg-[#0B0E14]/40"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {zone.icon}
                    {zone.label}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "translate-x-1 text-[#1FA4D3]" : "text-neutral-700"}`} />
                </button>
              );
            })}
          </nav>

          {/* Mobile Overlay Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#151922] border border-[#1FA4D3]/30 rounded-xl overflow-hidden shadow-2xl animate-fade-in p-2 space-y-1 z-30">
              {zones.map((zone) => {
                const isActive = zone.id === activeZone;
                return (
                  <button
                    key={zone.id}
                    onClick={() => changeZone(zone.id)}
                    className={`w-full text-left px-4 py-3 rounded text-xs font-heading font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                      isActive 
                        ? "bg-[#1FA4D3]/10 text-[#1FA4D3]" 
                        : "text-[#A3A9B8] hover:text-white"
                    }`}
                  >
                    {zone.icon}
                    {zone.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Brief Factual Bio Card under Nav */}
          <div className="bg-[#151922]/50 border border-[#202634] p-4 rounded-xl space-y-3 font-mono-custom text-[11px] text-[#A3A9B8]">
            <div className="flex justify-between border-b border-[#202634]/60 pb-2">
              <span className="font-semibold text-white">UNDERGRADUATE:</span>
              <span className="text-right">B.Tech CSE Core</span>
            </div>
            <div className="flex justify-between border-b border-[#202634]/60 pb-2">
              <span className="font-semibold text-white">INSTITUTION:</span>
              <span className="text-right">{EDUCATION_DATA.institution}</span>
            </div>
            <div className="flex justify-between border-b border-[#202634]/60 pb-2">
              <span className="font-semibold text-white">CUMULATIVE CGPA:</span>
              <span className="text-emerald-400 font-bold">{EDUCATION_DATA.cgpa}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-white">PROJECT COUNT:</span>
              <span className="text-[#C38A3A] font-bold">4 Production</span>
            </div>
          </div>

        </aside>

        {/* RIGHT DISPLAY VIEWPORT (Desk: Span 9) */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Quick jump instruction strip */}
          <div className="bg-[#151922] border border-[#202634] rounded-xl px-5 py-3 flex items-center justify-between text-xs text-[#A3A9B8] font-mono-custom beam-line">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C38A3A]" />
              <span>Dossier Registry updated for Year 2026.</span>
            </div>
            <span className="text-[10px] opacity-75">STRICTLY FACTUAL</span>
          </div>

          {/* ACTIVE MODULE VIEW */}
          <div className="transition-all duration-300">
            
            {/* Zone 1: Home Command Center */}
            {activeZone === "home" && (
              <div className="space-y-6">
                {/* Hero Greeting Board */}
                <div className="bg-[#151922] border border-[#202634] rounded-xl p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1FA4D3] animate-ping" />
                    <span className="text-[10px] font-mono-custom text-[#1FA4D3] tracking-wider uppercase font-bold">
                      ENGINEERING PORTAL INITIATED
                    </span>
                  </div>

                  <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">
                    Premium Interactive <br className="hidden md:inline" /> 
                    Command Console.
                  </h1>

                  <p className="text-xs md:text-sm text-[#A3A9B8] leading-relaxed max-w-2xl">
                    I am <strong className="text-white">Koustav Dey</strong>, a computer science software engineer and founder of <strong className="text-[#C38A3A]">The TechGen</strong>. I design premium full-stack interfaces, custom 3D visualization utilities, and resilient predictive architectures. Inspect below the coordinate map of my Smart-City city centerpiece, OmniCross.
                  </p>
                </div>

                {/* Holographic 3D Interactive Centerpiece */}
                <HolographicTable />
              </div>
            )}

            {/* Zone 2: Case Studies */}
            {activeZone === "projects" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Detailed Case Studies Room</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Expanding individual floating cards reveals structural problem statements, architectural nodes, performance speeds, and raw software logic blocks.
                  </p>
                </div>
                <ProjectsZone />
              </div>
            )}

            {/* Zone 3: Timeline */}
            {activeZone === "experience" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Cinematic Timeline Track</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Step forward and backward between educational coordinates at SNU, startup initiatives like The TechGen, and professional intern landmarks.
                  </p>
                </div>
                <ExperienceTimeline />
              </div>
            )}

            {/* Zone 4: Skills Matrix */}
            {activeZone === "skills" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Capabilities & Systems network</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Query languages, frontend structures, databases, and algorithms below to check confidence percentages and applied projects.
                  </p>
                </div>
                <SkillsNetwork />
              </div>
            )}

            {/* Zone 5: Configurator */}
            {activeZone === "services" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Contract Scope Configurator</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Select technical capabilities, adjust anticipated contract hours, and calculate dynamic pricing estimates for your engineering requirements.
                  </p>
                </div>
                <ServicesConfigurator />
              </div>
            )}

            {/* Zone 6: Dev Terminal */}
            {activeZone === "terminal" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Developer Terminal Console</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Directly query my credentials database using the classic command terminal interface. Try <code className="text-[#1FA4D3] font-mono-custom font-bold">help</code> to list commands.
                  </p>
                </div>
                <Terminal />
              </div>
            )}

            {/* Zone 7: Certificates */}
            {activeZone === "certificates" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Verified Academic Credentials</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Search and filter verified badges and completion certifications from HackerRank, Coursera, GeeksforGeeks, and Udemy.
                  </p>
                </div>
                <CertificatesGallery />
              </div>
            )}

            {/* Zone 8: Blog Journal */}
            {activeZone === "blog" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Systems Engineering Journal</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Technical publications and logs covering algorithm optimizations, quadtree grids, and fail-safe frontend designs.
                  </p>
                </div>
                <BlogJournal />
              </div>
            )}

            {/* Zone 9: Secret Game */}
            {activeZone === "secret" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">OmniCross Grid Defender</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Neutralize network packet spikes and routing congestion in this high-frequency arcade defensive shooter. Sound synthesized dynamically.
                  </p>
                </div>
                <SecretGame />
              </div>
            )}

            {/* Zone 10: Resume & Contact */}
            {activeZone === "contact" && (
              <div className="space-y-6">
                <div className="bg-[#151922] border border-[#202634] p-5 rounded-xl">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Transmission Gateway & Printable CV</h3>
                  <p className="text-xs text-[#A3A9B8] leading-relaxed">
                    Lock in contracts, arrange technical interviews, or view and print Koustav's strict factual career resume layout below.
                  </p>
                </div>
                <ContactCenter />
              </div>
            )}

          </div>

        </main>

      </div>

      {/* Shortcuts overlay modal */}
      {showShortcuts && (
        <div className="fixed inset-0 z-50 bg-[#050608]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#151922] border border-[#202634] p-6 rounded-xl w-full max-w-sm space-y-4">
            <div className="flex justify-between items-center border-b border-[#202634]/60 pb-2">
              <span className="font-heading font-bold text-sm text-[#1FA4D3]">KEYBOARD TELEPORTS</span>
              <button onClick={() => setShowShortcuts(false)} className="text-[#A3A9B8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono-custom text-xs text-[#A3A9B8]">
              <div className="flex justify-between">
                <span>[Alt] + [H]</span>
                <span className="text-white">Go Command Center</span>
              </div>
              <div className="flex justify-between">
                <span>[Alt] + [T]</span>
                <span className="text-white">Go Terminal</span>
              </div>
              <div className="flex justify-between">
                <span>[Alt] + [G]</span>
                <span className="text-white">Go Secret Defender</span>
              </div>
              <div className="flex justify-between">
                <span>[Alt] + [R]</span>
                <span className="text-white">Go Printable Resume</span>
              </div>
              <div className="border-t border-[#202634]/60 pt-2.5 flex justify-between text-[10px] text-[#C38A3A]">
                <span>Konami Code:</span>
                <span>↑ ↑ ↓ ↓ ← → ← → B A</span>
              </div>
            </div>

            <button
              onClick={() => setShowShortcuts(false)}
              className="w-full py-2 rounded bg-[#0B0E14] border border-[#202634] hover:border-[#1FA4D3] text-xs font-semibold text-white uppercase transition-colors"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}

      {/* Global telemetry footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-8 mt-12 border-t border-[#202634]/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono-custom text-[#A3A9B8]">
        <div>
          © 2026 KOUSTAV DEY. ALL COGNITIVE INTELLECT SECURED.
        </div>
        
        <div className="flex gap-4 items-center">
          <a href="https://github.com/Koustav-Source" target="_blank" rel="noreferrer" className="hover:text-[#1FA4D3] transition-colors">
            GITHUB
          </a>
          <a href="https://www.linkedin.com/in/koustav-dey-3a13bb310/" target="_blank" rel="noreferrer" className="hover:text-[#1FA4D3] transition-colors">
            LINKEDIN
          </a>
          <span className="text-neutral-700">|</span>
          <span className="text-[#C38A3A]">KOUSTAV_OS v5.2</span>
        </div>
      </footer>

    </div>
  );
}
