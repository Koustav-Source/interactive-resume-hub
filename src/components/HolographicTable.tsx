import React, { useRef, useEffect, useState } from "react";
import { ShieldAlert, Cpu, RefreshCw, Radio } from "lucide-react";

// Web Audio synthesizer for premium sound feedback
const playBeep = (freq: number, type: OscillatorType = "sine", duration = 0.1) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Web Audio blocked or unsupported
  }
};

interface IntersectionNode {
  id: string;
  name: string;
  x: number; // 3D coordinates from -150 to 150
  y: number;
  z: number;
  status: "NORMAL" | "CONGESTED" | "EMERGENCY";
  lightState: "GREEN" | "YELLOW" | "RED";
  carCount: number;
  flowRate: number;
}

export const HolographicTable: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Holographic Table States
  const [nodes, setNodes] = useState<IntersectionNode[]>([
    { id: "node-1", name: "Core Terminal Alfa", x: -80, y: 0, z: -80, status: "NORMAL", lightState: "GREEN", carCount: 14, flowRate: 88 },
    { id: "node-2", name: "Sector 4 Highway", x: 80, y: 0, z: -80, status: "NORMAL", lightState: "RED", carCount: 35, flowRate: 42 },
    { id: "node-3", name: "Tech Park Central", x: 80, y: 0, z: 80, status: "CONGESTED", lightState: "GREEN", carCount: 52, flowRate: 21 },
    { id: "node-4", name: "West Bypass Delta", x: -80, y: 0, z: 80, status: "NORMAL", lightState: "GREEN", carCount: 18, flowRate: 91 },
    { id: "node-5", name: "Kolkata Hub Main", x: 0, y: 0, z: 0, status: "EMERGENCY", lightState: "RED", carCount: 45, flowRate: 5 },
    { id: "node-6", name: "Sister Nivedita Link", x: 0, y: 30, z: -120, status: "NORMAL", lightState: "GREEN", carCount: 8, flowRate: 95 }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-5");
  const [rotationAngle, setRotationAngle] = useState<number>(0.4); // azimuth
  const [pitchAngle, setPitchAngle] = useState<number>(0.6); // elevation
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [emergencyActive, setEmergencyActive] = useState<boolean>(false);
  const [adaptiveLights, setAdaptiveLights] = useState<boolean>(true);
  const [radarPulse, setRadarPulse] = useState<number>(0);
  const [frameTime, setFrameTime] = useState<string>("0.00ms");

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  // Particle simulation for traffic flow along 3D pathways
  const particlesRef = useRef<Array<{ x: number, y: number, z: number, speed: number, targetIdx: number, size: number, color: string }>>([]);

  useEffect(() => {
    // Generate initial vehicles moving between grid nodes
    const initialParticles = [];
    for (let i = 0; i < 45; i++) {
      const startNode = nodes[Math.floor(Math.random() * nodes.length)];
      const endNode = nodes[Math.floor(Math.random() * nodes.length)];
      initialParticles.push({
        x: startNode.x,
        y: startNode.y,
        z: startNode.z,
        speed: 0.01 + Math.random() * 0.015,
        targetIdx: nodes.indexOf(endNode),
        size: 1.5 + Math.random() * 2,
        color: Math.random() > 0.8 ? "#1FA4D3" : "#C38A3A"
      });
    }
    particlesRef.current = initialParticles;
  }, []);

  // Handle Resize and Main Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const handleResize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      canvas.width = (rect?.width || 600) * window.devicePixelRatio;
      canvas.height = (rect?.height || 450) * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // Game-loop
    let lastTime = performance.now();
    
    const render = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;
      setFrameTime(dt.toFixed(2) + "ms");

      // Auto-orbit when not dragging
      let currentRotation = rotationAngle;
      if (!isDragging) {
        currentRotation += 0.0012;
      }

      setRadarPulse(prev => (prev + 0.02) % Math.PI);

      // Simulation parameters updates
      if (Math.random() > 0.98) {
        setNodes(prev => prev.map(node => {
          if (node.id === "node-5" && emergencyActive) {
            return { ...node, status: "EMERGENCY", flowRate: 98, carCount: 3 };
          }
          const flowVar = (Math.random() - 0.5) * 5;
          const countVar = Math.floor((Math.random() - 0.5) * 4);
          const newCount = Math.max(2, Math.min(100, node.carCount + countVar));
          const newFlow = Math.max(5, Math.min(100, Math.round(node.flowRate + flowVar)));
          
          let nextLight = node.lightState;
          if (adaptiveLights && Math.random() > 0.9) {
            nextLight = node.lightState === "GREEN" ? "RED" : node.lightState === "RED" ? "YELLOW" : "GREEN";
          }
          
          return {
            ...node,
            carCount: newCount,
            flowRate: newFlow,
            lightState: nextLight,
            status: newCount > 40 ? "CONGESTED" : "NORMAL"
          };
        }));
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;
      const centerX = width / 2;
      const centerY = height / 2 + 15;

      // 3D projection mathematical logic
      const project = (x: number, y: number, z: number) => {
        // Rotate Azimuth
        const cosR = Math.cos(currentRotation);
        const sinR = Math.sin(currentRotation);
        const xRot = x * cosR - z * sinR;
        const zRot = x * sinR + z * cosR;

        // Rotate Pitch (Elevation)
        const cosP = Math.cos(pitchAngle);
        const sinP = Math.sin(pitchAngle);
        const yRot = y * cosP - zRot * sinP;
        const zFinal = y * sinP + zRot * cosP;

        // Perspective Divide
        const dist = 320;
        const depthScale = dist / (dist + zFinal);
        
        return {
          x: centerX + xRot * depthScale * 1.4,
          y: centerY - yRot * depthScale * 1.4,
          depth: zFinal,
          visible: zFinal > -dist
        };
      };

      // 1. Draw Blueprint Base Matrix (Grid Lines on Y=0 Plane)
      ctx.strokeStyle = "rgba(32, 38, 52, 0.45)";
      ctx.lineWidth = 1;
      const gridSize = 160;
      const step = 40;

      for (let g = -gridSize; g <= gridSize; g += step) {
        // Longitudinal grid lines
        ctx.beginPath();
        let prevP = project(-gridSize, 0, g);
        ctx.moveTo(prevP.x, prevP.y);
        for (let s = -gridSize; s <= gridSize; s += 20) {
          const pt = project(s, 0, g);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        // Transversal grid lines
        ctx.beginPath();
        prevP = project(g, 0, -gridSize);
        ctx.moveTo(prevP.x, prevP.y);
        for (let s = -gridSize; s <= gridSize; s += 20) {
          const pt = project(g, 0, s);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // 2. Draw Concentric Holographic Rings (Radar rings at 0,0,0)
      for (let r = 50; r <= 150; r += 50) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(31, 164, 211, ${0.15 - r * 0.0005})`;
        ctx.lineWidth = 1.5;
        let startPt = project(r, 0, 0);
        ctx.moveTo(startPt.x, startPt.y);
        for (let th = 0; th <= Math.PI * 2; th += 0.1) {
          const pt = project(Math.cos(th) * r, 0, Math.sin(th) * r);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // 3. Draw Connection Roads between nodes
      ctx.strokeStyle = "rgba(31, 164, 211, 0.18)";
      ctx.lineWidth = 2;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          // Connecting close nodes or hierarchy lines
          const distSq = Math.pow(nodes[i].x - nodes[j].x, 2) + Math.pow(nodes[i].z - nodes[j].z, 2);
          if (distSq < 22000) {
            const p1 = project(nodes[i].x, nodes[i].y, nodes[i].z);
            const p2 = project(nodes[j].x, nodes[j].y, nodes[j].z);
            
            ctx.beginPath();
            if (nodes[i].status === "EMERGENCY" || nodes[j].status === "EMERGENCY") {
              ctx.strokeStyle = "rgba(195, 138, 58, 0.35)"; // bronze line for active emergency
              ctx.setLineDash([4, 4]);
            } else {
              ctx.strokeStyle = "rgba(31, 164, 211, 0.15)";
              ctx.setLineDash([]);
            }
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.setLineDash([]);

      // 4. Update and Draw Flow Particles (Vehicles)
      particlesRef.current.forEach(p => {
        const targetNode = nodes[p.targetIdx];
        // Move towards target node
        const dx = targetNode.x - p.x;
        const dy = targetNode.y - p.y;
        const dz = targetNode.z - p.z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        if (dist < 4) {
          // Arrived: choose new random target
          p.targetIdx = Math.floor(Math.random() * nodes.length);
        } else {
          p.x += (dx / dist) * p.speed * dt;
          p.y += (dy / dist) * p.speed * dt;
          p.z += (dz / dist) * p.speed * dt;
        }

        const proj = project(p.x, p.y, p.z);
        if (proj.visible) {
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, p.size * (120 / (120 + proj.depth)), 0, Math.PI * 2);
          ctx.fillStyle = emergencyActive ? "#C38A3A" : p.color;
          ctx.fill();
        }
      });

      // 5. Render Intersections Nodes with holographic beams
      nodes.forEach(node => {
        const proj = project(node.x, node.y, node.z);
        if (!proj.visible) return;

        const isSelected = node.id === selectedNodeId;
        const nodeSize = isSelected ? 8 : 5.5;

        // Holographic vertical laser line projecting upward
        ctx.beginPath();
        const beamTop = project(node.x, node.y + 40, node.z);
        const grad = ctx.createLinearGradient(proj.x, proj.y, beamTop.x, beamTop.y);
        grad.addColorStop(0, node.status === "EMERGENCY" ? "rgba(195, 138, 58, 0.5)" : "rgba(31, 164, 211, 0.4)");
        grad.addColorStop(1, "rgba(31, 164, 211, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = isSelected ? 2.5 : 1;
        ctx.moveTo(proj.x, proj.y);
        ctx.lineTo(beamTop.x, beamTop.y);
        ctx.stroke();

        // Base node dot
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, nodeSize, 0, Math.PI * 2);
        let nodeColor = "#1FA4D3";
        if (node.status === "EMERGENCY") nodeColor = "#C38A3A";
        else if (node.status === "CONGESTED") nodeColor = "#ef4444";
        ctx.fillStyle = nodeColor;
        ctx.fill();

        // Selected node pulse ring
        if (isSelected) {
          ctx.beginPath();
          const rSize = nodeSize + Math.sin(radarPulse * 2.5) * 8;
          ctx.arc(proj.x, proj.y, rSize, 0, Math.PI * 2);
          ctx.strokeStyle = nodeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Mini Label Above node
        ctx.font = "8px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(163, 169, 184, 0.9)";
        ctx.textAlign = "center";
        ctx.fillText(node.name, proj.x, proj.y - 12);

        // Render light indicators
        const lightProj = project(node.x + 8, node.y, node.z + 8);
        ctx.beginPath();
        ctx.arc(lightProj.x, lightProj.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = node.lightState === "GREEN" ? "#10b981" : node.lightState === "YELLOW" ? "#f59e0b" : "#ef4444";
        ctx.fill();
      });

      // 6. Draw HUD overlays directly inside canvas (simulated system scope)
      ctx.strokeStyle = "rgba(31, 164, 211, 0.15)";
      ctx.lineWidth = 1;
      
      // Top left corner brackets
      ctx.beginPath();
      ctx.moveTo(15, 25); ctx.lineTo(15, 15); ctx.lineTo(25, 15);
      ctx.stroke();
      // Bottom right corner brackets
      ctx.beginPath();
      ctx.moveTo(width - 15, height - 25); ctx.lineTo(width - 15, height - 15); ctx.lineTo(width - 25, height - 15);
      ctx.stroke();

      // Telemetry statistics
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(31, 164, 211, 0.85)";
      ctx.textAlign = "left";
      ctx.fillText(`ROT_AZIMUTH: ${currentRotation.toFixed(3)}rad`, 20, 25);
      ctx.fillText(`ROT_PITCH: ${pitchAngle.toFixed(3)}rad`, 20, 38);
      ctx.fillText(`LIVE_NODES: ${nodes.length}`, 20, 51);
      
      // Bottom Telemetry
      ctx.fillStyle = "rgba(163, 169, 184, 0.6)";
      ctx.fillText("L-CLICK & DRAG TO ORBIT MATRIX | CLK OVERLAY FOR FOCUS", 20, height - 18);

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [rotationAngle, pitchAngle, isDragging, nodes, selectedNodeId, emergencyActive, adaptiveLights, radarPulse]);

  // Handle Drag / Rotate logic
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotationAngle(prev => prev + dx * 0.008);
    setPitchAngle(prev => Math.max(0.1, Math.min(Math.PI / 2 - 0.1, prev - dy * 0.008)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    playBeep(650, "sine", 0.08);
  };

  // Sound triggering functions
  const triggerEmergency = () => {
    const nextState = !emergencyActive;
    setEmergencyActive(nextState);
    
    setNodes(prev => prev.map(n => {
      if (n.id === "node-5") {
        return {
          ...n,
          status: nextState ? "EMERGENCY" : "NORMAL",
          lightState: nextState ? "GREEN" : "RED",
          carCount: nextState ? 2 : 45
        };
      }
      return n;
    }));

    if (nextState) {
      playBeep(220, "sawtooth", 0.35);
      setTimeout(() => playBeep(440, "sawtooth", 0.35), 150);
    } else {
      playBeep(330, "sine", 0.15);
    }
  };

  const triggerAdaptiveToggle = () => {
    setAdaptiveLights(!adaptiveLights);
    playBeep(520, "triangle", 0.1);
  };

  const optimizeGrid = () => {
    setNodes(prev => prev.map(n => ({
      ...n,
      carCount: Math.max(5, Math.floor(n.carCount * 0.7)),
      lightState: "GREEN",
      status: "NORMAL"
    })));
    playBeep(880, "sine", 0.2);
    setTimeout(() => playBeep(1200, "sine", 0.15), 100);
  };

  return (
    <div className="w-full bg-[#0B0E14] border border-[#202634] rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
      {/* 3D Visualizer Viewport */}
      <div 
        ref={containerRef} 
        className="flex-1 min-h-[300px] md:min-h-[420px] relative cursor-grab active:cursor-grabbing bg-radial from-[#0B0E14] to-[#050608]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        
        {/* Holographic Header Bar */}
        <div className="absolute top-4 right-4 pointer-events-none bg-[#151922]/80 border border-[#202634] backdrop-blur-md px-3 py-1.5 rounded text-[10px] font-mono-custom flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#1FA4D3] animate-pulse" />
          <span className="text-[#A3A9B8]">MATRIX ONLINE / FE: {frameTime}</span>
        </div>
      </div>

      {/* Control / Telemetry Sidebar */}
      <div className="w-full md:w-[320px] bg-[#151922] border-t md:border-t-0 md:border-l border-[#202634] p-5 flex flex-col justify-between">
        <div>
          {/* Section title */}
          <div className="flex items-center gap-2 mb-4 border-b border-[#202634] pb-3">
            <Radio className="w-4 h-4 text-[#1FA4D3] animate-pulse" />
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#F5F7FA]">OmniCross Telemetry</span>
          </div>

          {/* Quick node selector */}
          <div className="mb-4">
            <span className="text-[10px] font-mono-custom text-[#A3A9B8] block mb-2 uppercase">Select Intersection Node</span>
            <div className="grid grid-cols-2 gap-1.5">
              {nodes.map(n => (
                <button
                  key={n.id}
                  onClick={() => handleNodeClick(n.id)}
                  className={`px-2 py-1 text-[10px] font-mono-custom text-left rounded border transition-all ${
                    n.id === selectedNodeId
                      ? "border-[#1FA4D3] bg-[#1FA4D3]/10 text-[#F5F7FA]"
                      : "border-[#202634] bg-[#0B0E14]/50 text-[#A3A9B8] hover:border-[#1FA4D3]/50"
                  }`}
                >
                  <div className="truncate font-semibold">{n.name}</div>
                  <div className="flex items-center justify-between mt-0.5 text-[9px] opacity-80">
                    <span className={n.status === "EMERGENCY" ? "text-[#C38A3A]" : n.status === "CONGESTED" ? "text-red-400" : "text-[#1FA4D3]"}>
                      {n.status}
                    </span>
                    <span>Q:{n.carCount}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Node Inspector Panel */}
          <div className="bg-[#0B0E14]/80 border border-[#202634] p-3.5 rounded-lg mb-4 font-mono-custom">
            <div className="flex justify-between items-start mb-2.5">
              <div>
                <div className="text-[9px] text-[#A3A9B8]">INSPECTING NODE</div>
                <div className="text-xs font-bold text-[#F5F7FA] uppercase">{selectedNode.name}</div>
              </div>
              <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                selectedNode.status === "EMERGENCY"
                  ? "bg-[#C38A3A]/20 text-[#C38A3A] border border-[#C38A3A]/40"
                  : selectedNode.status === "CONGESTED"
                  ? "bg-red-500/10 text-red-400 border border-red-500/20"
                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              }`}>
                {selectedNode.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-[#202634]/60 pt-2">
              <div>
                <span className="text-[#A3A9B8] block">Light Interval:</span>
                <span className="text-white font-bold flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    selectedNode.lightState === "GREEN" ? "bg-emerald-400" : selectedNode.lightState === "YELLOW" ? "bg-amber-400" : "bg-red-500"
                  }`} />
                  {selectedNode.lightState}
                </span>
              </div>
              <div>
                <span className="text-[#A3A9B8] block">Current Flow:</span>
                <span className="text-white font-bold">{selectedNode.flowRate}% Rate</span>
              </div>
              <div>
                <span className="text-[#A3A9B8] block">Telemetry Queue:</span>
                <span className="text-[#1FA4D3] font-bold">{selectedNode.carCount} Units</span>
              </div>
              <div>
                <span className="text-[#A3A9B8] block">Latitude Delta:</span>
                <span className="text-white font-semibold">{(selectedNode.x / 100).toFixed(2)}N</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Triggers with Sound */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-mono-custom text-[#A3A9B8] uppercase block">Control Directive Overrides</span>
          
          <button
            onClick={triggerEmergency}
            className={`w-full py-2 px-3 text-[10px] font-mono-custom font-bold uppercase rounded border flex items-center justify-between transition-all ${
              emergencyActive
                ? "bg-[#C38A3A]/20 border-[#C38A3A] text-[#C38A3A] animate-pulse"
                : "bg-[#0B0E14] border-[#202634] text-[#A3A9B8] hover:border-[#C38A3A] hover:text-[#C38A3A]"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Emergency Vehicle Route
            </span>
            <span>{emergencyActive ? "ACTIVE" : "STANDBY"}</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={triggerAdaptiveToggle}
              className={`py-2 px-2 text-[9px] font-mono-custom font-bold uppercase rounded border flex items-center justify-center gap-1 transition-all ${
                adaptiveLights
                  ? "bg-[#1FA4D3]/10 border-[#1FA4D3] text-[#1FA4D3]"
                  : "bg-[#0B0E14] border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3]"
              }`}
            >
              <Cpu className="w-3 h-3" />
              Adaptive AI
            </button>
            <button
              onClick={optimizeGrid}
              className="py-2 px-2 text-[9px] font-mono-custom font-bold uppercase rounded border bg-[#0B0E14] border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3] hover:text-white flex items-center justify-center gap-1 transition-all"
            >
              <RefreshCw className="w-3 h-3" />
              Optimize Flow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
