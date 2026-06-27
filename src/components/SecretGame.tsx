import React, { useRef, useEffect, useState } from "react";
import { Play, RotateCcw, Shield, Activity, Award, Flame, Sliders } from "lucide-react";

// Synthesizer engine for game audio using Web Audio API
const playLaserSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.15);
    
    gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {}
};

const playExplosionSound = (lowFreq = false) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(lowFreq ? 120 : 350, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.35);
    
    gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.35);
  } catch (e) {}
};

const playPowerupSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.25);
    
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.25);
  } catch (e) {}
};

export const SecretGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Game states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [shield, setShield] = useState<number>(100);
  const [level, setLevel] = useState<number>(1);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [packetIntensity, setPacketIntensity] = useState<number>(30); // congestion packet multiplier
  const [powerLevel, setPowerLevel] = useState<number>(1);

  // Telemetry Metrics
  const [simulatedFPS, setSimulatedFPS] = useState<number>(60);
  const [simulatedLoad, setSimulatedLoad] = useState<number>(12.4);
  const [activePacketsCount, setActivePacketsCount] = useState<number>(0);

  // Input states
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const playerXRef = useRef<number>(200);

  useEffect(() => {
    // Load local highscore
    const saved = localStorage.getItem("koustav_game_highscore");
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (e.code === "Space" && isPlaying) {
        e.preventDefault(); // prevent scroll
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isPlaying]);

  // Main Canvas Render and Game Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const width = 450;
    const height = 350;
    canvas.width = width;
    canvas.height = height;

    // Entities
    let lasers: Array<{ x: number; y: number; speed: number }> = [];
    let enemies: Array<{ x: number; y: number; speed: number; hp: number; size: number; maxHp: number }> = [];
    let stars: Array<{ x: number; y: number; speed: number; size: number }> = [];
    let powerups: Array<{ x: number; y: number; type: string; size: number }> = [];

    // Initialize decorative tech stars
    for (let i = 0; i < 20; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.5 + Math.random() * 1.5,
        size: 0.8 + Math.random() * 1.2
      });
    }

    let lastFire = 0;
    let frameTimes: number[] = [];
    let spawnTimer = 0;

    const gameLoop = (time: number) => {
      // FPS measurement
      const lastFrameTime = frameTimes[frameTimes.length - 1] || time;
      const currentFps = Math.round(1000 / (time - lastFrameTime));
      frameTimes.push(time);
      if (frameTimes.length > 30) frameTimes.shift();
      if (Math.random() > 0.85) {
        setSimulatedFPS(Math.min(60, isNaN(currentFps) ? 60 : currentFps));
        setSimulatedLoad(Number((8 + Math.sin(time / 2000) * 3 + (enemies.length * 0.8)).toFixed(1)));
      }

      // Background wipe
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, width, height);

      // Render Matrix Grid scrolling background
      ctx.strokeStyle = "rgba(32, 38, 52, 0.15)";
      ctx.lineWidth = 1;
      const scrollY = (time * 0.05) % 40;
      for (let y = scrollY - 40; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Stars floating background
      ctx.fillStyle = "rgba(163, 169, 184, 0.4)";
      stars.forEach(s => {
        s.y += s.speed;
        if (s.y > height) s.y = 0;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      });

      if (isPlaying && !isGameOver) {
        // Player input handlers
        if (keysRef.current["ArrowLeft"] || keysRef.current["KeyA"]) {
          playerXRef.current = Math.max(20, playerXRef.current - 5);
        }
        if (keysRef.current["ArrowRight"] || keysRef.current["KeyD"]) {
          playerXRef.current = Math.min(width - 20, playerXRef.current + 5);
        }

        // Auto or manual fire triggers
        if (keysRef.current["Space"] && time - lastFire > 180) {
          if (powerLevel === 1) {
            lasers.push({ x: playerXRef.current, y: height - 40, speed: 7 });
          } else if (powerLevel === 2) {
            lasers.push({ x: playerXRef.current - 8, y: height - 40, speed: 7 });
            lasers.push({ x: playerXRef.current + 8, y: height - 40, speed: 7 });
          } else {
            lasers.push({ x: playerXRef.current - 12, y: height - 40, speed: 7 });
            lasers.push({ x: playerXRef.current, y: height - 45, speed: 8 });
            lasers.push({ x: playerXRef.current + 12, y: height - 40, speed: 7 });
          }
          lastFire = time;
          playLaserSound();
        }

        // Enemy spawn system
        spawnTimer += 1;
        const spawnInterval = Math.max(30, 90 - level * 10 - Math.floor(packetIntensity / 2));
        if (spawnTimer >= spawnInterval) {
          spawnTimer = 0;
          enemies.push({
            x: 30 + Math.random() * (width - 60),
            y: -20,
            speed: 1.2 + Math.random() * 1.5 + level * 0.3,
            hp: level + (Math.random() > 0.8 ? 2 : 0),
            maxHp: level,
            size: 10 + Math.random() * 8
          });
        }

        // Spawning occasional powerups
        if (Math.random() > 0.997 && powerups.length < 2) {
          powerups.push({
            x: 30 + Math.random() * (width - 60),
            y: -10,
            type: Math.random() > 0.5 ? "SHIELD" : "WEAPON",
            size: 8
          });
        }
      }

      // Draw and update Lasers
      ctx.fillStyle = "#1FA4D3";
      lasers.forEach((l, index) => {
        l.y -= l.speed;
        ctx.fillRect(l.x - 1.5, l.y, 3, 10);
        // glowing laser trail
        ctx.shadowColor = "#1FA4D3";
        ctx.shadowBlur = 6;
        ctx.fillStyle = "#F5F7FA";
        ctx.fillRect(l.x - 1, l.y, 2, 8);
        ctx.shadowBlur = 0; // reset
        ctx.fillStyle = "#1FA4D3";

        if (l.y < -10) lasers.splice(index, 1);
      });

      // Draw and update Congestion packet blocks (Enemies)
      enemies.forEach((e, index) => {
        if (isPlaying && !isGameOver) {
          e.y += e.speed;
        }

        // Enemy core block
        ctx.strokeStyle = "rgba(239, 68, 68, 0.8)";
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "rgba(239, 68, 68, 0.15)";
        
        ctx.beginPath();
        ctx.rect(e.x - e.size / 2, e.y - e.size / 2, e.size, e.size);
        ctx.fill();
        ctx.stroke();

        // Inner glowing core
        ctx.fillStyle = "rgba(239, 68, 68, 0.6)";
        ctx.fillRect(e.x - e.size / 4, e.y - e.size / 4, e.size / 2, e.size / 2);

        // Tech indicators on enemy
        ctx.font = "7px 'JetBrains Mono', monospace";
        ctx.fillStyle = "#A3A9B8";
        ctx.textAlign = "center";
        ctx.fillText(`PACKET_${e.hp}M`, e.x, e.y - e.size / 2 - 4);

        // Check if out of bounds (leak congestion)
        if (e.y > height + 20) {
          enemies.splice(index, 1);
          if (isPlaying && !isGameOver) {
            setShield(prev => {
              const nextShield = Math.max(0, prev - 15);
              if (nextShield === 0) {
                setIsGameOver(true);
                playExplosionSound(true);
              } else {
                playExplosionSound(false);
              }
              return nextShield;
            });
          }
        }

        // Laser collision checking
        lasers.forEach((l, lIdx) => {
          const dx = l.x - e.x;
          const dy = l.y - e.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < e.size / 2 + 3) {
            // Hit!
            lasers.splice(lIdx, 1);
            e.hp -= 1;
            playExplosionSound(false);

            if (e.hp <= 0) {
              enemies.splice(index, 1);
              setScore(prev => {
                const nextScore = prev + 10 * level;
                if (nextScore > highScore) {
                  setHighScore(nextScore);
                  localStorage.setItem("koustav_game_highscore", nextScore.toString());
                }
                // Level Up check
                if (nextScore > 0 && nextScore % 150 === 0) {
                  setLevel(l => Math.min(10, l + 1));
                  playPowerupSound();
                }
                return nextScore;
              });
            }
          }
        });

        // Player collision checking
        if (isPlaying && !isGameOver) {
          const px = playerXRef.current;
          const py = height - 25;
          const distPlayer = Math.sqrt(Math.pow(px - e.x, 2) + Math.pow(py - e.y, 2));
          if (distPlayer < e.size / 2 + 15) {
            enemies.splice(index, 1);
            setShield(prev => {
              const nextShield = Math.max(0, prev - 25);
              if (nextShield === 0) {
                setIsGameOver(true);
                playExplosionSound(true);
              } else {
                playExplosionSound(true);
              }
              return nextShield;
            });
          }
        }
      });

      // Update Powerups
      powerups.forEach((pu, index) => {
        if (isPlaying && !isGameOver) {
          pu.y += 1.5;
        }

        // Draw spinning gold star-like powerup
        ctx.strokeStyle = "#C38A3A";
        ctx.lineWidth = 1;
        ctx.fillStyle = "rgba(195, 138, 58, 0.2)";
        
        ctx.beginPath();
        const rotVal = (time * 0.003) % (Math.PI * 2);
        ctx.arc(pu.x, pu.y, pu.size, rotVal, rotVal + Math.PI * 1.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#C38A3A";
        ctx.font = "8px 'JetBrains Mono', monospace";
        ctx.fillText(pu.type === "SHIELD" ? "+SHLD" : "+WPN", pu.x, pu.y + 3);

        // Boundary check
        if (pu.y > height + 20) {
          powerups.splice(index, 1);
        }

        // Grab collision checking
        const px = playerXRef.current;
        const py = height - 25;
        const dist = Math.sqrt(Math.pow(px - pu.x, 2) + Math.pow(py - pu.y, 2));
        if (dist < 22) {
          powerups.splice(index, 1);
          playPowerupSound();
          if (pu.type === "SHIELD") {
            setShield(prev => Math.min(100, prev + 35));
          } else {
            setPowerLevel(p => Math.min(3, p + 1));
          }
        }
      });

      // Draw Player ship (OmniCross security router node)
      const pX = playerXRef.current;
      const pY = height - 25;

      // Outer safety rings
      ctx.strokeStyle = "rgba(31, 164, 211, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pX, pY, 16, 0, Math.PI * 2);
      ctx.stroke();

      // Main Triangle Vessel
      ctx.fillStyle = "#1FA4D3";
      ctx.beginPath();
      ctx.moveTo(pX, pY - 14);
      ctx.lineTo(pX - 12, pY + 8);
      ctx.lineTo(pX + 12, pY + 8);
      ctx.closePath();
      ctx.fill();

      // Glowing power level core
      ctx.fillStyle = powerLevel === 3 ? "#C38A3A" : "#F5F7FA";
      ctx.beginPath();
      ctx.arc(pX, pY + 1, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Exhaust thruster flame
      if (isPlaying && !isGameOver && Math.random() > 0.3) {
        ctx.fillStyle = Math.random() > 0.5 ? "#C38A3A" : "#ef4444";
        ctx.beginPath();
        ctx.moveTo(pX - 4, pY + 9);
        ctx.lineTo(pX, pY + 16 + Math.random() * 6);
        ctx.lineTo(pX + 4, pY + 9);
        ctx.closePath();
        ctx.fill();
      }

      // HUD instructions over raw game if uninitiated
      if (!isPlaying) {
        ctx.fillStyle = "rgba(11, 14, 20, 0.85)";
        ctx.fillRect(0, 0, width, height);

        ctx.font = "14px 'Space Grotesk', sans-serif";
        ctx.fillStyle = "#F5F7FA";
        ctx.textAlign = "center";
        ctx.fillText("OMNICROSS GRID DEFENDER", width / 2, height / 2 - 40);

        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = "#A3A9B8";
        ctx.fillText("Neutralize core latency and routing leaks.", width / 2, height / 2 - 20);
        ctx.fillText("Controls: [A][D] or [←][→] keys to maneuver.", width / 2, height / 2 + 10);
        ctx.fillText("Shoot: Hold [SPACEBAR] continuously.", width / 2, height / 2 + 25);
        
        ctx.fillStyle = "#1FA4D3";
        ctx.fillText("CLICK 'INITIATE ROUTER' BELOW TO DEPLOY", width / 2, height / 2 + 65);
      }

      if (isGameOver) {
        ctx.fillStyle = "rgba(21, 25, 34, 0.9)";
        ctx.fillRect(0, 0, width, height);

        ctx.font = "16px 'Space Grotesk', sans-serif";
        ctx.fillStyle = "#ef4444";
        ctx.textAlign = "center";
        ctx.fillText("ROUTER CONGESTION COLLAPSE", width / 2, height / 2 - 30);

        ctx.font = "11px 'JetBrains Mono', monospace";
        ctx.fillStyle = "#F5F7FA";
        ctx.fillText(`Final Routing Score: ${score}`, width / 2, height / 2 + 5);
        ctx.fillText(`Highest Node Cleaned: Level ${level}`, width / 2, height / 2 + 20);
        
        ctx.fillStyle = "#1FA4D3";
        ctx.fillText("PRESS 'RELOAD ROUTER' TO TRY AGAIN", width / 2, height / 2 + 55);
      }

      setActivePacketsCount(enemies.length);

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, isGameOver, level, score, highScore, packetIntensity, powerLevel]);

  const startGame = () => {
    setIsPlaying(true);
    setIsGameOver(false);
    setScore(0);
    setShield(100);
    setLevel(1);
    setPowerLevel(1);
    playPowerupSound();
  };

  const handleIntensityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPacketIntensity(Number(e.target.value));
  };

  return (
    <div className="w-full bg-[#151922] border border-[#202634] rounded-xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
      
      {/* Game Screen Viewport */}
      <div ref={containerRef} className="flex-1 bg-black p-4 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#202634]">
        
        {/* Game Stats Bar */}
        <div className="w-full max-w-[450px] flex items-center justify-between mb-2 font-mono-custom text-[11px] bg-[#151922] border border-[#202634] px-3 py-2 rounded">
          <div className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-[#C38A3A]" />
            <span className="text-[#A3A9B8]">SCORE:</span>
            <span className="text-[#F5F7FA] font-bold">{score}</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-[#1FA4D3]" />
            <span className="text-[#A3A9B8]">LEVEL:</span>
            <span className="text-[#1FA4D3] font-bold">{level}</span>
          </div>
          <div className="flex items-center gap-1.5 w-[110px]">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[#A3A9B8]">SHLD:</span>
            <div className="flex-1 bg-neutral-800 h-2.5 rounded overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  shield > 50 ? "bg-emerald-500" : shield > 25 ? "bg-amber-500" : "bg-red-500 animate-pulse"
                }`}
                style={{ width: `${shield}%` }}
              />
            </div>
          </div>
        </div>

        {/* The Game Canvas */}
        <div className="relative border border-[#202634] rounded-lg overflow-hidden bg-[#050608]">
          <canvas ref={canvasRef} className="block w-full max-w-[450px]" />
          
          {/* Virtual On-screen controller overlay for mobile/mouse users */}
          {isPlaying && !isGameOver && (
            <div className="absolute bottom-2 left-2 right-2 flex justify-between pointer-events-none md:hidden">
              <button 
                onTouchStart={() => { keysRef.current["ArrowLeft"] = true; }}
                onTouchEnd={() => { keysRef.current["ArrowLeft"] = false; }}
                className="pointer-events-auto w-12 h-12 bg-neutral-900/80 border border-neutral-700 rounded-full flex items-center justify-center text-white active:bg-[#1FA4D3]/40"
              >
                ◀
              </button>
              <button 
                onTouchStart={() => { keysRef.current["Space"] = true; }}
                onTouchEnd={() => { keysRef.current["Space"] = false; }}
                className="pointer-events-auto px-6 h-12 bg-neutral-900/80 border border-neutral-700 rounded-lg flex items-center justify-center text-white active:bg-orange-500/40 text-[10px] font-bold"
              >
                AUTO-FIRE
              </button>
              <button 
                onTouchStart={() => { keysRef.current["ArrowRight"] = true; }}
                onTouchEnd={() => { keysRef.current["ArrowRight"] = false; }}
                className="pointer-events-auto w-12 h-12 bg-neutral-900/80 border border-neutral-700 rounded-full flex items-center justify-center text-white active:bg-[#1FA4D3]/40"
              >
                ▶
              </button>
            </div>
          )}
        </div>

        {/* Start / Action button */}
        <div className="w-full max-w-[450px] mt-3 flex gap-2">
          {!isPlaying || isGameOver ? (
            <button
              onClick={startGame}
              className="flex-1 py-2.5 px-4 rounded bg-[#1FA4D3] text-black font-heading font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-black" />
              Initiate Router Defender
            </button>
          ) : (
            <button
              onClick={startGame}
              className="flex-1 py-2.5 px-4 rounded border border-[#202634] bg-neutral-900 text-[#A3A9B8] font-heading font-semibold text-xs uppercase tracking-wider hover:border-[#1FA4D3] hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Router Thread
            </button>
          )}
        </div>
      </div>

      {/* Advanced Performance & System Monitor Controls */}
      <div className="w-full lg:w-[280px] p-5 flex flex-col justify-between bg-[#151922]">
        <div>
          <div className="flex items-center gap-2 border-b border-[#202634] pb-3 mb-4">
            <Activity className="w-4 h-4 text-[#C38A3A]" />
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#F5F7FA]">Diagnostic Console</span>
          </div>

          <div className="space-y-4 font-mono-custom text-[11px]">
            <div>
              <div className="flex justify-between text-[#A3A9B8] mb-1">
                <span>SIMULATED_FPS:</span>
                <span className={simulatedFPS > 55 ? "text-emerald-400" : "text-amber-400"}>{simulatedFPS} FPS</span>
              </div>
              <div className="w-full bg-[#050608] h-1.5 rounded overflow-hidden">
                <div 
                  className="bg-[#1FA4D3] h-full transition-all duration-300"
                  style={{ width: `${(simulatedFPS / 60) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[#A3A9B8] mb-1">
                <span>V8_MEM_HEAP:</span>
                <span className="text-[#F5F7FA]">34.2 MB / 512 MB</span>
              </div>
              <div className="w-full bg-[#050608] h-1.5 rounded overflow-hidden">
                <div className="bg-[#C38A3A] h-full" style={{ width: "12%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[#A3A9B8] mb-1">
                <span>CPU_THREAD_LOAD:</span>
                <span className="text-white">{simulatedLoad}%</span>
              </div>
              <div className="w-full bg-[#050608] h-1.5 rounded overflow-hidden">
                <div 
                  className="bg-amber-400 h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, simulatedLoad * 2)}%` }}
                />
              </div>
            </div>

            <div className="border-t border-[#202634]/60 pt-3 space-y-1 text-[#A3A9B8]">
              <div className="flex justify-between">
                <span>ACTIVE_PACKETS:</span>
                <span className="text-white">{activePacketsCount}</span>
              </div>
              <div className="flex justify-between">
                <span>LATE_THROTTLE:</span>
                <span className="text-white">NONE</span>
              </div>
              <div className="flex justify-between">
                <span>HIGH_SCORE:</span>
                <span className="text-[#C38A3A] font-bold">{highScore} PTS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulation Modifier Sliders */}
        <div className="mt-6 border-t border-[#202634] pt-4">
          <div className="flex items-center gap-1.5 mb-2.5 text-[10px] uppercase font-mono-custom text-[#A3A9B8]">
            <Sliders className="w-3.5 h-3.5 text-[#1FA4D3]" />
            <span>Simulation Parameters</span>
          </div>

          <label className="text-[10px] font-mono-custom text-[#A3A9B8] block mb-1">
            CONGESTION PACKET INTENSITY: {packetIntensity}
          </label>
          <input
            type="range"
            min="10"
            max="80"
            value={packetIntensity}
            onChange={handleIntensityChange}
            className="w-full h-1 bg-[#050608] rounded-lg appearance-none cursor-pointer accent-[#1FA4D3]"
          />
          <div className="flex justify-between text-[8px] font-mono-custom text-neutral-600 mt-1">
            <span>LOW CONGESTION</span>
            <span>HIGH BULK</span>
          </div>
        </div>

      </div>
    </div>
  );
};
