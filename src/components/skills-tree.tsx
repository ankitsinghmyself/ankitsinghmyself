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
import { useEffect, useMemo, useState } from "react";

type SkillKind = "root" | "category" | "technology";

type SkillNodeData = {
  abbreviation: string;
  accent?: string;
  hasChildren: boolean;
  kind: SkillKind;
  label: string;
  compact: boolean;
};

type SkillDefinition = Omit<SkillNodeData, "compact" | "hasChildren"> & { id: string; parent?: string };

const skillDefinitions: SkillDefinition[] = [
  { id: "engineering", label: "Software Engineering", abbreviation: "SE", kind: "root" },
  { id: "frontend", parent: "engineering", label: "Frontend", abbreviation: "FE", kind: "category" },
  { id: "backend", parent: "engineering", label: "Backend", abbreviation: "BE", kind: "category" },
  { id: "data-cloud", parent: "engineering", label: "Data & Cloud", abbreviation: "DC", kind: "category" },
  { id: "tooling", parent: "engineering", label: "Engineering & Tooling", abbreviation: "ET", kind: "category" },

  { id: "javascript", parent: "frontend", label: "JavaScript", abbreviation: "JS", kind: "technology", accent: "#F7DF1E" },
  { id: "architecture", parent: "frontend", label: "Architecture", abbreviation: "AR", kind: "category" },
  { id: "performance", parent: "frontend", label: "Performance", abbreviation: "PF", kind: "category" },
  { id: "react", parent: "javascript", label: "React", abbreviation: "R", kind: "technology", accent: "#61DAFB" },
  { id: "next", parent: "javascript", label: "Next.js", abbreviation: "N", kind: "technology", accent: "#FFFFFF" },
  { id: "typescript", parent: "javascript", label: "TypeScript", abbreviation: "TS", kind: "technology", accent: "#3178C6" },
  { id: "redux", parent: "javascript", label: "Redux Toolkit", abbreviation: "RTK", kind: "technology", accent: "#764ABC" },
  { id: "react-native", parent: "javascript", label: "React Native", abbreviation: "RN", kind: "technology", accent: "#61DAFB" },
  { id: "micro-frontends", parent: "architecture", label: "Micro-frontends", abbreviation: "MF", kind: "technology", accent: "#8B5CF6" },
  { id: "module-federation", parent: "architecture", label: "Module Federation", abbreviation: "MF", kind: "technology", accent: "#8B5CF6" },
  { id: "responsive", parent: "architecture", label: "Responsive Design", abbreviation: "RD", kind: "technology", accent: "#38BDF8" },
  { id: "web-vitals", parent: "performance", label: "Core Web Vitals", abbreviation: "CWV", kind: "technology", accent: "#F59E0B" },
  { id: "webpack", parent: "performance", label: "Webpack", abbreviation: "W", kind: "technology", accent: "#8DD6F9" },
  { id: "vite", parent: "performance", label: "Vite", abbreviation: "V", kind: "technology", accent: "#A78BFA" },

  { id: "node", parent: "backend", label: "Node.js", abbreviation: "N", kind: "technology", accent: "#5FA04E" },
  { id: "java", parent: "backend", label: "Java", abbreviation: "J", kind: "technology", accent: "#F89820" },
  { id: "apis", parent: "backend", label: "APIs", abbreviation: "API", kind: "category" },
  { id: "express", parent: "node", label: "Express.js", abbreviation: "EX", kind: "technology", accent: "#FFFFFF" },
  { id: "spring", parent: "java", label: "Spring Boot", abbreviation: "SB", kind: "technology", accent: "#6DB33F" },
  { id: "maven", parent: "java", label: "Maven", abbreviation: "MV", kind: "technology", accent: "#C71A36" },
  { id: "rest", parent: "apis", label: "REST APIs", abbreviation: "REST", kind: "technology", accent: "#38BDF8" },
  { id: "graphql", parent: "apis", label: "GraphQL", abbreviation: "GQL", kind: "technology", accent: "#E535AB" },
  { id: "bff", parent: "apis", label: "BFF", abbreviation: "BFF", kind: "technology", accent: "#14B8A6" },

  { id: "databases", parent: "data-cloud", label: "Databases", abbreviation: "DB", kind: "category" },
  { id: "cloud", parent: "data-cloud", label: "Cloud", abbreviation: "CL", kind: "category" },
  { id: "cicd", parent: "data-cloud", label: "CI/CD", abbreviation: "CI", kind: "category" },
  { id: "mongodb", parent: "databases", label: "MongoDB", abbreviation: "MG", kind: "technology", accent: "#47A248" },
  { id: "mysql", parent: "databases", label: "MySQL", abbreviation: "MY", kind: "technology", accent: "#4479A1" },
  { id: "sql", parent: "databases", label: "SQL", abbreviation: "SQL", kind: "technology", accent: "#4479A1" },
  { id: "prisma", parent: "databases", label: "Prisma", abbreviation: "P", kind: "technology", accent: "#FFFFFF" },
  { id: "aws", parent: "cloud", label: "AWS", abbreviation: "AWS", kind: "technology", accent: "#FF9900" },
  { id: "docker", parent: "cloud", label: "Docker", abbreviation: "D", kind: "technology", accent: "#2496ED" },
  { id: "github-actions", parent: "cicd", label: "GitHub Actions", abbreviation: "GA", kind: "technology", accent: "#C9D1D9" },

  { id: "testing", parent: "tooling", label: "Testing", abbreviation: "T", kind: "category" },
  { id: "development", parent: "tooling", label: "Development", abbreviation: "DV", kind: "category" },
  { id: "jest", parent: "testing", label: "Jest", abbreviation: "J", kind: "technology", accent: "#C21325" },
  { id: "playwright", parent: "testing", label: "Playwright", abbreviation: "PW", kind: "technology", accent: "#45BA4B" },
  { id: "git", parent: "development", label: "Git", abbreviation: "G", kind: "technology", accent: "#F05032" },
  { id: "agile", parent: "development", label: "Agile", abbreviation: "A", kind: "technology", accent: "#0EA5E9" },
  { id: "scrum", parent: "development", label: "Scrum", abbreviation: "S", kind: "technology", accent: "#0EA5E9" },
];

const childIds = new Set(skillDefinitions.flatMap((skill) => (skill.parent ? [skill.parent] : [])));

const SkillNode = ({ data }: NodeProps<Node<SkillNodeData>>) => {
  const accent = data.accent ?? "#94A3B8";
  const className =
    data.kind === "root"
      ? "border-accent/60 bg-accent/10 text-foreground"
      : data.kind === "category"
        ? "border-border bg-surface-raised text-muted-foreground"
        : "border-white/10 bg-background text-foreground hover:-translate-y-0.5";

  return (
    <div
      className={`flex ${data.compact ? "min-w-[92px] gap-1.5 px-2 py-1.5 text-[9px]" : "min-w-[142px] gap-2 px-3 py-2 text-xs"} items-center rounded-lg border font-medium shadow-lg transition-transform ${className}`}
      style={data.kind === "technology" ? { boxShadow: `0 7px 25px ${accent}1C` } : undefined}
    >
      {data.kind !== "root" && (
        <Handle type="target" position={Position.Top} className="!border-border !bg-muted-foreground" />
      )}
      <span
        className={`${data.compact ? "h-4 min-w-4 text-[7px]" : "h-5 min-w-5 text-[9px]"} flex items-center justify-center rounded font-bold`}
        style={{ backgroundColor: `${accent}24`, color: accent }}
      >
        {data.abbreviation}
      </span>
      <span>{data.label}</span>
      {data.hasChildren && <Handle type="source" position={Position.Bottom} className="!border-border !bg-muted-foreground" />}
    </div>
  );
};

const nodeTypes = { skill: SkillNode };

function createTree(compact: boolean) {
  const columnWidth = compact ? 122 : 188;
  const rowHeight = compact ? 42 : 56;
  const root = skillDefinitions.find((skill) => skill.id === "engineering")!;
  const columns = skillDefinitions.filter((skill) => skill.parent === "engineering");
  const nodes: Node<SkillNodeData>[] = [
    {
      id: root.id,
      type: "skill",
      position: { x: ((columns.length - 1) * columnWidth) / 2, y: 8 },
      data: { ...root, compact, hasChildren: true },
    },
  ];

  const layoutBranch = (parentId: string, column: number, y: number): number => {
    const skill = skillDefinitions.find((item) => item.id === parentId)!;
    nodes.push({
      id: skill.id,
      type: "skill",
      position: { x: column * columnWidth, y },
      data: { ...skill, compact, hasChildren: childIds.has(skill.id) },
    });

    let nextY = y + rowHeight;
    skillDefinitions
      .filter((item) => item.parent === parentId)
      .forEach((child) => {
        nextY = layoutBranch(child.id, column, nextY);
      });
    return nextY + (childIds.has(parentId) ? compact ? 8 : 14 : 0);
  };

  columns.forEach((category, index) => layoutBranch(category.id, index, compact ? 72 : 88));

  const edges: Edge[] = skillDefinitions.flatMap((skill) =>
    skill.parent
      ? [{
          id: `${skill.parent}-${skill.id}`,
          source: skill.parent,
          target: skill.id,
          type: "smoothstep",
          animated: skill.parent === "engineering",
          style: { stroke: skill.parent === "engineering" ? "#F59E0B" : "#475569", strokeWidth: skill.parent === "engineering" ? 1.5 : 1 },
        }]
      : []
  );

  return { nodes, edges };
}

export const SkillsTree = () => {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateLayout = () => setCompact(window.innerWidth < 768);
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const { nodes, edges } = useMemo(() => createTree(compact), [compact]);

  return (
    <section aria-label="Technology skills tree" className="mt-12 overflow-hidden rounded-2xl border border-border bg-[#0A0D12] shadow-2xl">
      <div className="border-b border-border px-6 py-5 sm:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Tech Stack</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">How my skills connect.</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Technologies, architecture patterns, and engineering tools I use to build scalable frontend and full-stack applications.
        </p>
      </div>
      <div className="h-[520px] sm:h-[620px] lg:h-[700px]">
        <ReactFlow
          key={compact ? "compact" : "full"}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: compact ? 0.04 : 0.1 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          edgesFocusable={false}
          nodesFocusable={false}
          panOnDrag={false}
          zoomOnDoubleClick={false}
          zoomOnPinch={false}
          zoomOnScroll={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={20} size={1} color="#334155" className="opacity-40" />
        </ReactFlow>
      </div>
    </section>
  );
};
