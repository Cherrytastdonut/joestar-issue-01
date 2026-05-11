"use client";

/* =========================================================
   MindMap · 홈 인터랙티브 마인드맵 v2 (FIXED)
   ----------------------------------------------------------
   · 수정: SVG transform 충돌 해결
   · 호버 시 노드가 자기 중심에서 깔끔하게 확대
   · 와리가리 (깜빡임) 무한 루프 제거
   ========================================================= */

import { useRouter } from "next/navigation";
import { useState } from "react";

const NODES = [
  { id: "about", label: "About", subtitle: "자기소개", x: 160, y: 130, r: 42, accent: false, href: "/about" },
  { id: "stand", label: "Stand", subtitle: "능력치", x: 520, y: 130, r: 42, accent: false, href: "/stand" },
  { id: "projects", label: "Projects", subtitle: "5 PARTS", x: 80, y: 280, r: 48, accent: true, href: "/projects" },
  { id: "skills", label: "Skills", subtitle: "기술스택", x: 600, y: 280, r: 42, accent: false, href: "/skills" },
  { id: "manifesto", label: "Manifesto", subtitle: "선언문", x: 160, y: 430, r: 48, accent: true, href: "/manifesto" },
  { id: "contact", label: "Contact", subtitle: "연락처", x: 520, y: 430, r: 42, accent: false, href: "/contact" },
];

const CENTER = { x: 340, y: 280, r: 62 };

export default function MindMap() {
  const router = useRouter();
  const [hovered, setHovered] = useState(null);

  return (
    <svg
      width="100%"
      viewBox="0 0 680 540"
      role="img"
      aria-labelledby="mindmap-title mindmap-desc"
      style={{ display: "block", maxWidth: "680px", margin: "0 auto" }}
    >
      <title id="mindmap-title">이강건 포트폴리오 마인드맵</title>
      <desc id="mindmap-desc">
        중앙에 이강건 노드, 주변에 6개 섹션 노드. 클릭하면 해당 섹션으로 이동합니다.
      </desc>

      {/* 연결선 */}
      {NODES.map((node) => (
        <line
          key={`line-${node.id}`}
          x1={CENTER.x}
          y1={CENTER.y}
          x2={node.x}
          y2={node.y}
          stroke="#888780"
          strokeWidth="0.5"
          opacity={hovered === node.id ? 1 : 0.5}
          style={{ transition: "opacity 200ms ease" }}
        />
      ))}

      {/* 중앙 노드 */}
      <g style={{ pointerEvents: "none" }}>
        <circle cx={CENTER.x} cy={CENTER.y} r={CENTER.r} fill="#FCDE5A" stroke="#1A1814" strokeWidth="1.5" />
        <text x={CENTER.x} y={CENTER.y - 6} textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize="13" fontWeight="500" fill="#1A1814">LEE KANG</text>
        <text x={CENTER.x} y={CENTER.y + 10} textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize="13" fontWeight="500" fill="#1A1814">GEON</text>
        <text x={CENTER.x} y={CENTER.y + 28} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2" fill="#444441">이강건 · 中心</text>
      </g>

      {/* 가지 노드 6개 - FIXED: SVG attribute transform 만 사용, CSS 제거 */}
      {NODES.map((node) => {
        const isHovered = hovered === node.id;
        const radiusBase = node.r;
        const radiusHovered = node.r * 1.3;
        const fontScale = isHovered ? 1.3 : 1.0;

        return (
          <g
            key={node.id}
            onMouseEnter={() => setHovered(node.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => router.push(node.href)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                router.push(node.href);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`${node.label} 섹션으로 이동`}
            style={{
              cursor: "pointer",
              outline: "none",
            }}
          >
            {/* 호버 영역 (반지름은 살짝 커진 상태로 고정 - 영역이 흔들리지 않음) */}
            <circle
              cx={node.x}
              cy={node.y}
              r={radiusHovered + 8}
              fill="transparent"
            />
            {/* 실제 노드 원 (반지름 자체가 부드럽게 변함) */}
            <circle
              cx={node.x}
              cy={node.y}
              r={isHovered ? radiusHovered : radiusBase}
              fill={node.accent ? "#FCDE5A" : "#FFFFFF"}
              stroke="#1A1814"
              strokeWidth={isHovered ? "1.5" : "0.5"}
              style={{
                transition: "r 250ms cubic-bezier(0.34, 1.56, 0.64, 1), stroke-width 200ms ease",
              }}
            />
            <text
              x={node.x}
              y={node.y - 2}
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontStyle="italic"
              fontSize={14 * fontScale}
              fontWeight="500"
              fill="#1A1814"
              style={{ transition: "font-size 250ms cubic-bezier(0.34, 1.56, 0.64, 1)" }}
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y={node.y + 16}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={9 * fontScale}
              letterSpacing="1.5"
              fill="#5F5E5A"
              style={{ transition: "font-size 250ms cubic-bezier(0.34, 1.56, 0.64, 1)" }}
            >
              {node.subtitle}
            </text>
          </g>
        );
      })}

      {/* 하단 힌트 */}
      <text x={340} y={510} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="#888780">
        — HOVER · CLICK · EXPLORE —
      </text>
    </svg>
  );
}