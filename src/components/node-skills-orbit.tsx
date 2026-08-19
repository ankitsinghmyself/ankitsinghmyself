"use client";

import {
  Background,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  SiDocker,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTypescript,
} from "react-icons/si";
import { Braces, CloudCog, GitBranch, Network, UserRound } from "lucide-react";

type OrbitNodeData = {
  accent: string;
  description: string;
  icon: keyof typeof icons;
  label: string;
  targetSide: Position;
};

const icons = {
  aws: CloudCog,
  docker: SiDocker,
  git: GitBranch,
  javascript: SiJavascript,
  mongodb: SiMongodb,
  nest: SiNestjs,
  next: SiNextdotjs,
  node: SiNodedotjs,
  react: SiReact,
  redux: SiRedux,
  sql: SiMysql,
  typescript: SiTypescript,
  api: Network,
  architecture: Braces,
  cloud: CloudCog,
  tooling: GitBranch,
} as const;

const skillDefinitions: Array<Omit<OrbitNodeData, "targetSide"> & { id: string; x: number; y: number }> = [
  { id: "javascript", label: "JavaScript", icon: "javascript", accent: "#F7DF1E", description: "Core language", x: 398, y: 12 },
  { id: "typescript", label: "TypeScript", icon: "typescript", accent: "#3178C6", description: "Type-safe development", x: 626, y: 58 },
  { id: "react", label: "React", icon: "react", accent: "#61DAFB", description: "Component-driven UI", x: 790, y: 190 },
  { id: "next", label: "Next.js", icon: "next", accent: "#FFFFFF", description: "Production web apps", x: 816, y: 390 },
  { id: "node", label: "Node.js", icon: "node", accent: "#5FA04E", description: "Server-side runtime", x: 700, y: 560 },
  { id: "nest", label: "NestJS", icon: "nest", accent: "#E0234E", description: "Structured APIs", x: 478, y: 632 },
  { id: "mongodb", label: "MongoDB", icon: "mongodb", accent: "#47A248", description: "Document database", x: 244, y: 590 },
  { id: "sql", label: "SQL / MySQL", icon: "sql", accent: "#4479A1", description: "Relational data", x: 54, y: 438 },
  { id: "docker", label: "Docker", icon: "docker", accent: "#2496ED", description: "Containerized delivery", x: 0, y: 236 },
  { id: "aws", label: "AWS", icon: "aws", accent: "#FF9900", description: "Cloud infrastructure", x: 142, y: 68 },
  { id: "api", label: "REST & GraphQL", icon: "api", accent: "#E535AB", description: "API design", x: 250, y: 152 },
  { id: "tooling", label: "Git & CI/CD", icon: "git", accent: "#F05032", description: "Reliable delivery", x: 122, y: 360 },
  { id: "graphql", label: "GraphQL", icon: "api", accent: "#E535AB", description: "Flexible APIs", x: 342, y: 730 },
  { id: "ssr", label: "SSR", icon: "architecture", accent: "#61DAFB", description: "Server-rendered apps", x: 610, y: 730 },
  { id: "bem", label: "BEM", icon: "architecture", accent: "#F7DF1E", description: "CSS architecture", x: 850, y: 80 },
];

function sideTowardCenter(x: number, y: number): Position {
  const dx = 450 - x;
  const dy = 340 - y;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Position.Right : Position.Left) : dy > 0 ? Position.Bottom : Position.Top;
}

const OrbitSkillNode = ({ data }: NodeProps<Node<OrbitNodeData>>) => {
  const Icon = data?.icon ? icons[data.icon] : undefined;

  return (
    <div
      className="group flex w-[152px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#111827]/90 px-3 py-2.5 shadow-xl backdrop-blur transition duration-200 hover:-translate-y-1"
      style={{ boxShadow: `0 12px 30px ${data.accent}20` }}
    >
      <Handle type="target" position={data.targetSide} className="!h-2 !w-2 !border-0" style={{ background: data.accent }} />
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${data.accent}20`, color: data.accent }}>
        {Icon ? <Icon className="h-4.5 w-4.5" aria-hidden="true" /> : <span className="text-[10px] font-bold">{data.label.slice(0, 2)}</span>}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold text-slate-100">{data.label}</span>
        <span className="mt-0.5 block text-[10px] leading-tight text-slate-400">{data.description}</span>
      </span>
    </div>
  );
};

const HubNode = () => (
  <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-cyan-300/25 bg-[#111827]/90 text-center shadow-[0_0_55px_rgba(34,211,238,0.14)]">
    {[Position.Top, Position.Right, Position.Bottom, Position.Left].map((position) => (
      <Handle key={position} id={position} type="source" position={position} className="!h-2 !w-2 !border-0 !bg-cyan-300" />
    ))}
    <UserRound className="h-8 w-8 animate-pulse text-cyan-300" strokeWidth={1.5} aria-hidden="true" />
  </div>
);

const nodeTypes = { hub: HubNode, skill: OrbitSkillNode };

const nodes: Node[] = [
  { id: "hub", type: "hub", position: { x: 372, y: 275 }, data: {} },
  ...skillDefinitions.map((skill) => ({
    id: skill.id,
    type: "skill",
    position: { x: skill.x, y: skill.y },
    data: { ...skill, targetSide: sideTowardCenter(skill.x, skill.y) },
  })),
];

const edges: Edge[] = skillDefinitions.map((skill) => {
  const dx = skill.x - 450;
  const dy = skill.y - 340;
  const sourceHandle = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Position.Right : Position.Left) : dy > 0 ? Position.Bottom : Position.Top;
  return {
    id: `hub-${skill.id}`,
    source: "hub",
    sourceHandle,
    target: skill.id,
    type: "smoothstep",
    style: { stroke: skill.accent, strokeOpacity: 0.55, strokeWidth: 1.5 },
  };
});

export const NodeSkillsOrbit = () => (
  <section aria-label="Core skill set" className="w-full overflow-hidden rounded-[28px] bg-transparent">
    <div className="h-[520px] sm:h-[620px] lg:h-[700px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        minZoom={0.7}
        maxZoom={1.8}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        edgesFocusable={false}
        nodesFocusable={false}
        panOnDrag={true}
        panOnScroll={false}
        zoomOnScroll={true}
        zoomOnPinch={true}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={24} size={1} color="#243146" />
      </ReactFlow>
    </div>
  </section>
);
