"use client";

import { useState, useRef } from "react";

export function HeroModules() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const moduleRefs = useRef<Record<string, HTMLButtonElement>>({});

  const modules = [
    {
      id: "interface",
      label: "Interface",
      description: "What people see and interact with",
    },
    { id: "api", label: "API", description: "Passes requests between parts" },
    {
      id: "data",
      label: "Data",
      description: "Remembers and stores information",
    },
    { id: "ai", label: "AI", description: "Reads, interprets, and generates" },
  ];

  const connections = [
    { from: "interface", to: "api" },
    { from: "api", to: "data" },
    { from: "api", to: "ai" },
  ];

  const modulePositions = {
    interface: { x: 10, y: 30 },
    api: { x: 45, y: 10 },
    data: { x: 80, y: 30 },
    ai: { x: 45, y: 50 },
  };

  return (
    <div
      aria-label="Software architecture modules"
      className="relative w-full max-w-[400px] aspect-square mx-auto"
      role="region"
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <marker
            id="arrowhead"
            markerHeight="7"
            markerUnits="strokeWidth"
            markerWidth="10"
            orient="auto"
            refX="9"
            refY="3.5"
          >
            <path d="M0,0 L0,7 L9,3.5 Z" fill="currentColor" />
          </marker>
        </defs>
        {connections.map((conn, idx) => {
          const from =
            modulePositions[conn.from as keyof typeof modulePositions];
          const to = modulePositions[conn.to as keyof typeof modulePositions];
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;
          const isActive =
            selectedModule &&
            (conn.from === selectedModule || conn.to === selectedModule);

          return (
            <g key={idx}>
              <path
                className={`transition-all duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  isActive ? "stroke-accent stroke-[3px]" : ""
                }`}
                d={`M${from.x} ${from.y} Q${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                markerEnd="url(#arrowhead)"
                stroke="var(--color-rule)"
                strokeWidth="2"
              />
            </g>
          );
        })}
      </svg>

      {modules.map((module) => {
        const pos = modulePositions[module.id as keyof typeof modulePositions];
        const isSelected = selectedModule === module.id;
        const hasActiveConnection = connections.some(
          (c) =>
            (c.from === module.id || c.to === module.id) &&
            selectedModule &&
            (c.from === selectedModule || c.to === selectedModule),
        );

        return (
          <button
            key={module.id}
            ref={(el) => {
              if (el) moduleRefs.current[module.id] = el;
            }}
            aria-describedby={isSelected ? `${module.id}-desc` : undefined}
            aria-pressed={isSelected}
            className={`
              absolute touch-target px-4 py-3 rounded-[8px] border-2 text-sm font-medium text-center
              transition-all duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
              ${isSelected ? "bg-accent text-on-accent border-accent z-10" : "bg-surface text-ink border-rule hover:border-accent/50"}
              ${hasActiveConnection && !isSelected ? "border-accent/50" : ""}
            `}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            onClick={() => setSelectedModule(isSelected ? null : module.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedModule(isSelected ? null : module.id);
              }
            }}
          >
            {module.label}
            {isSelected && (
              <span className="sr-only" id={`${module.id}-desc`}>
                {module.description}
              </span>
            )}
          </button>
        );
      })}

      {selectedModule && (
        <div
          aria-atomic="true"
          aria-live="polite"
          className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-full max-w-[300px] text-center px-4"
          role="status"
        >
          <p className="text-ink-muted text-sm font-medium transition-opacity duration-220">
            {modules.find((m) => m.id === selectedModule)?.description}
          </p>
        </div>
      )}
    </div>
  );
}
