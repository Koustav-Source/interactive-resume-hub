import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";
import { PROJECTS_DATA, BLOG_DATA, EDUCATION_DATA } from "../utils/data";

interface LogEntry {
  type: "input" | "system" | "success" | "error" | "output";
  text: string;
}

const playKeyTick = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(800 + Math.random() * 600, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.015, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.05);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (e) {}
};

export const Terminal: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    { type: "system", text: "SYSTEM INITIATED: KOUSTAV_DEY_OS v5.2.0-PROD" },
    { type: "system", text: "TYPE 'help' TO VIEW ALL CORE UTILITIES" },
    { type: "output", text: "Welcome. Enter commands to query Koustav Dey's engineering profile." }
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const newLogs = [...logs, { type: "input" as const, text: `koustav@os:~$ ${trimmed}` }];
    const parts = trimmed.split(" ");
    const command = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    setHistory(prev => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIdx(-1);

    switch (command) {
      case "help":
        newLogs.push({
          type: "output",
          text: `AVAILABLE COMMANDS:
  help       - Show this utility directory
  projects   - List premium projects or view details (e.g. 'projects omnicross')
  skills     - Render categorized technical matrix
  resume     - Print digital high-fidelity resume summary
  blog       - List technical engineering publications
  system     - Query machine status, FPS & adaptive engine properties
  contact    - Retrieve direct coordinates (Email, Github, Linkedin)
  clear      - Wipe terminal history
  secret     - Query system easter egg alerts
  linkedin   - Access LinkedIn verification coordinates
  github     - Teleport to developer repository index`
        });
        break;

      case "clear":
        setLogs([]);
        setInput("");
        return;

      case "projects":
        if (!arg) {
          const names = PROJECTS_DATA.map(p => `  • ${p.id.padEnd(12)} - ${p.title}`).join("\n");
          newLogs.push({
            type: "output",
            text: `KOUSTAV DEY ACTIVE PROJECTS:\n${names}\n\nType 'projects <id>' to inspect a detailed architecture study (e.g. 'projects omnicross').`
          });
        } else {
          const match = PROJECTS_DATA.find(p => p.id === arg.toLowerCase() || p.id.includes(arg.toLowerCase()));
          if (match) {
            newLogs.push({
              type: "success",
              text: `[INSPECTING PROJECT: ${match.title.toUpperCase()}]
Category:   ${match.category}
Metrics:    ${match.metrics.map(m => `${m.label}: ${m.value}`).join(" | ")}
Problem:    ${match.problem}
Solution:   ${match.solution}
Tech Stack: ${match.techStack.join(", ")}
Source:     ${match.githubUrl}`
            });
          } else {
            newLogs.push({
              type: "error",
              text: `PROJECT NOT FOUND: '${arg}'. Enter 'projects' to list valid IDs.`
            });
          }
        }
        break;

      case "skills":
        newLogs.push({
          type: "output",
          text: `KOUSTAV DEY CORE TECHNICAL CAPABILITIES:

Languages  :  [████████████████░░] Java, JavaScript, Python, SQL, C
Frontend   :  [██████████████████] React.js, Tailwind CSS, Canvas API, HTML5/CSS3
Backend    :  [██████████████░░░░] Node.js, Express, REST APIs
Databases  :  [██████████████░░░░] DBMS, SQL, MongoDB, LocalStorage
Core CS    :  [████████████████░░] Data Structures & Algorithms, OOP, Software Engineering`
        });
        break;

      case "resume":
        newLogs.push({
          type: "success",
          text: `=========================================
KOUSTAV DEY - COMPUTER SCIENCE & SOFTWARE ENGINEER
=========================================
Education:  B.Tech in CSE at Sister Nivedita University (2024-2028)
            CGPA: ${EDUCATION_DATA.cgpa} | SGPA: ${EDUCATION_DATA.sgpa}
Experience: 
 • Founder & Lead Developer at The TechGen (Student Initiative)
 • Full Stack Intern at InAmigos Foundation
 • Technical Content at CollegeTips
Skills:     Java, React.js, Python, OOPs, DBMS, Data Structures & Algorithms`
        });
        break;

      case "blog":
        const entries = BLOG_DATA.map(b => `  • [${b.date}] ${b.title} (${b.readTime})`).join("\n");
        newLogs.push({
          type: "output",
          text: `TECHNICAL JOURNAL INDEX:\n${entries}\n\nRead full articles in the dynamic visual 'Engineering Journal' section below.`
        });
        break;

      case "system":
        newLogs.push({
          type: "system",
          text: `SYSTEM STATUS OK.
------------------------------------
HOST_BROWSER  : ${navigator.userAgent.substring(0, 35)}...
ADAPTIVE_MODE : ENABLED (Responsive FPS throttles active)
SOUND_ENGINE  : WEB_AUDIO_API (Active)
RENDER_CONTEXT: HTML5_CANVAS_3D_VECTOR
TELEMETRY_LAT : 142ms
LATITUDE      : 22.5726° N (Kolkata, India)`
        });
        break;

      case "contact":
        newLogs.push({
          type: "success",
          text: `COORDINATES RECORDED:
  • Email:    k2006.royals@gmail.com
  • Phone:    +91 7980901278
  • LinkedIn: linkedin.com/in/koustav-dey-3a13bb310
  • GitHub:   github.com/Koustav-Source`
        });
        break;

      case "linkedin":
        newLogs.push({ type: "success", text: "TELEPORTING TO LINKEDIN OUTLET... (https://www.linkedin.com/in/koustav-dey-3a13bb310/)" });
        setTimeout(() => {
          window.open("https://www.linkedin.com/in/koustav-dey-3a13bb310/", "_blank");
        }, 800);
        break;

      case "github":
        newLogs.push({ type: "success", text: "TELEPORTING TO REPOSITORY PORTAL... (https://github.com/Koustav-Source)" });
        setTimeout(() => {
          window.open("https://github.com/Koustav-Source", "_blank");
        }, 800);
        break;

      case "secret":
        newLogs.push({
          type: "output",
          text: `[SYSTEM DIAGNOSTIC] UNLOCKED SECRETS:
  • Play the 'OmniCross Grid Defender' mini-game in SECRET MODE below.
  • Enter the famous Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) on your keyboard to toggle DEV MODE!`
        });
        break;

      default:
        newLogs.push({
          type: "error",
          text: `COMMAND NOT RECOGNIZED: '${command}'. Type 'help' to see available options.`
        });
    }

    setLogs(newLogs);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    playKeyTick();

    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0 && historyIdx < history.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <div className="w-full bg-[#050608] border border-[#202634] rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono-custom text-sm select-none">
      {/* Terminal Titlebar */}
      <div className="bg-[#0B0E14] border-b border-[#202634] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-[#1FA4D3]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A3A9B8]">Interactive Terminal Core</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#1FA4D3]/60" />
        </div>
      </div>

      {/* Terminal Console Output area */}
      <div 
        ref={containerRef}
        onClick={() => inputRef.current?.focus()}
        className="p-5 h-[340px] overflow-y-auto bg-black/60 backdrop-blur-sm scanline flex flex-col gap-2 cursor-text scroll-smooth"
      >
        <div className="text-[10px] leading-tight text-[#1FA4D3]/75 whitespace-pre mb-3 font-bold select-none">
{` _  _  _____  _  _  ____  ____  __   _  _     ____  ____  _  _ 
( )/ )(  _  )( )( )(  _ \\(_  _)/ _\\ ( \\/ )   (    \\(  __)( \\/ )
 )  (  )(_)(  ) __ (  )   /  )( /    \\ \\  /     ) D ( ) _)  \\  / 
(_)\\_)(_____)(_)(_)(_)\\_) (__)\\_/\\_/  \\/     (____/(____) (__)`}
        </div>

        {logs.map((log, index) => (
          <div 
            key={index}
            className={`whitespace-pre-wrap leading-relaxed ${
              log.type === "input"
                ? "text-[#F5F7FA] font-bold"
                : log.type === "system"
                ? "text-[#1FA4D3]/80 border-l-2 border-[#1FA4D3] pl-2 py-0.5 bg-[#1FA4D3]/5"
                : log.type === "success"
                ? "text-emerald-400 border-l-2 border-emerald-500 pl-2 py-0.5 bg-emerald-500/5"
                : log.type === "error"
                ? "text-red-400 font-semibold"
                : "text-[#A3A9B8]"
            }`}
          >
            {log.text}
          </div>
        ))}
      </div>

      {/* Active Input Line */}
      <div className="bg-[#0B0E14] border-t border-[#202634] px-5 py-3 flex items-center gap-2">
        <span className="text-[#1FA4D3] font-bold animate-pulse">koustav@os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type 'help' to unlock commands..."
          className="flex-1 bg-transparent border-none outline-none text-[#F5F7FA] caret-[#1FA4D3] font-mono-custom placeholder-neutral-600 selection:bg-[#1FA4D3]/30"
          autoComplete="off"
          spellCheck="false"
        />
        <div className="flex items-center gap-1.5 text-[10px] text-[#A3A9B8]/70 bg-[#151922] px-2 py-1 rounded border border-[#202634]">
          <Sparkles className="w-3 h-3 text-[#C38A3A]" />
          <span>Interactive OS</span>
        </div>
      </div>
    </div>
  );
};
