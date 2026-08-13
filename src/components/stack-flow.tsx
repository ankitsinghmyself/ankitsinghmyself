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
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
} from "react-icons/si";

type StackNodeData = {
  label: string;
  kind: "root" | "branch" | "technology";
};

const technologyIcons = {
  JavaScript: SiJavascript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  MongoDB: SiMongodb,
  SQL: SiMysql,
};

const technologyColors = {
  JavaScript: "text-[#F7DF1E]",
  React: "text-[#61DAFB]",
  "Next.js": "text-foreground",
  "Node.js": "text-[#5FA04E]",
  NestJS: "text-[#E0234E]",
  MongoDB: "text-[#47A248]",
  SQL: "text-[#4479A1]",
};

const StackNode = ({ data }: NodeProps<Node<StackNodeData>>) => {
  const Icon = data.kind === "technology" ? technologyIcons[data.label as keyof typeof technologyIcons] : null;
  const iconColor = data.kind === "technology" ? technologyColors[data.label as keyof typeof technologyColors] : "";

  return (
    <div
      className={
        data.kind === "root"
          ? "flex items-center gap-2 rounded-lg border border-[#F7DF1E]/50 bg-[#F7DF1E]/10 px-4 py-2 font-mono text-sm font-semibold text-foreground shadow-sm"
          : data.kind === "branch"
            ? "rounded-md border border-accent/50 bg-accent/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent"
            : "flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground shadow-sm"
      }
    >
      {data.kind !== "root" && (
        <Handle type="target" position={Position.Top} className="!border-border !bg-muted-foreground" />
      )}
      {Icon && <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden="true" />}
      {data.label}
      {(data.kind === "root" || data.kind === "branch") && (
        <Handle type="source" position={Position.Bottom} className="!border-border !bg-muted-foreground" />
      )}
    </div>
  );
};

const nodeTypes = { stack: StackNode };

const nodes: Node<StackNodeData>[] = [
  { id: "javascript", type: "stack", position: { x: 190, y: 12 }, data: { label: "JavaScript", kind: "root" } },
  { id: "frontend", type: "stack", position: { x: 50, y: 108 }, data: { label: "Frontend", kind: "branch" } },
  { id: "backend", type: "stack", position: { x: 330, y: 108 }, data: { label: "Backend", kind: "branch" } },
  { id: "react", type: "stack", position: { x: 0, y: 190 }, data: { label: "React", kind: "technology" } },
  { id: "next", type: "stack", position: { x: 115, y: 190 }, data: { label: "Next.js", kind: "technology" } },
  { id: "node", type: "stack", position: { x: 280, y: 190 }, data: { label: "Node.js", kind: "technology" } },
  { id: "nest", type: "stack", position: { x: 390, y: 190 }, data: { label: "NestJS", kind: "technology" } },
  { id: "databases", type: "stack", position: { x: 325, y: 266 }, data: { label: "Databases", kind: "branch" } },
  { id: "mongodb", type: "stack", position: { x: 270, y: 344 }, data: { label: "MongoDB", kind: "technology" } },
  { id: "sql", type: "stack", position: { x: 400, y: 344 }, data: { label: "SQL", kind: "technology" } },
];

const edges: Edge[] = [
  { id: "js-fe", source: "javascript", target: "frontend", type: "smoothstep", animated: true },
  { id: "js-be", source: "javascript", target: "backend", type: "smoothstep", animated: true },
  { id: "fe-react", source: "frontend", target: "react", type: "smoothstep" },
  { id: "fe-next", source: "frontend", target: "next", type: "smoothstep" },
  { id: "be-node", source: "backend", target: "node", type: "smoothstep" },
  { id: "be-nest", source: "backend", target: "nest", type: "smoothstep" },
  { id: "be-databases", source: "backend", target: "databases", type: "smoothstep" },
  { id: "databases-mongodb", source: "databases", target: "mongodb", type: "smoothstep" },
  { id: "databases-sql", source: "databases", target: "sql", type: "smoothstep" },
];

export const StackFlow = () => (
  <div className="h-[410px] w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface-raised">
    <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnDoubleClick={false}
        zoomOnPinch={false}
        zoomOnScroll={false}
        proOptions={{ hideAttribution: true }}
    >
      <Background gap={18} size={1} className="opacity-30" />
    </ReactFlow>
  </div>
);
