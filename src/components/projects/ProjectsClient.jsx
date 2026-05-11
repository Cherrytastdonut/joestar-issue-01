"use client";

/* =========================================================
   ProjectsClient · 4 카드 + 1 recovery 그리드
   ----------------------------------------------------------
   · 진입 시 풍성한 애니메이션 (zajno 톤)
   · 헤더 RevealText + 카드 마스크 슬라이드
   · BEAT 4 v2: 푸터 화살표 \u2193 escape
   ========================================================= */

import { motion } from "framer-motion";
import RevealText from "@/components/animation/RevealText";
import ProjectCard from "@/components/projects/ProjectCard";
import projectsData from "@/content/projects.json";

export default function ProjectsClient() {
  const { projects, recovery } = projectsData;

  return (
    <main
      style={{
        background: "var(--color-paper)",
        minHeight: "100vh",
        padding: "0 0 80px",
        position: "relative",
      }}
    >
      {/* 우측 세로 사이드 라벨 */}
      <div
        style={{
          position: "fixed",
          top: "50%",
          right: "16px",
          transform: "translateY(-50%) rotate(180deg)",
          writingMode: "vertical-rl",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "var(--tracking-widest)",
          color: "var(--color-ash)",
          opacity: 0.7,
          zIndex: 90,
          pointerEvents: "none",
        }}
      >
        ISSUE 01 · SS 26 · PROJECTS
      </div>

      {/* ========================================
          헤더 · 거대 챕터 번호 + 빅 타이틀
          ======================================== */}
      <section
        style={{
          maxWidth: "var(--content-max)",
          margin: "0 auto",
          padding: "48px 64px 64px",
          position: "relative",
        }}
      >
        {/* 거대한 배경 챕터 번호 */}
        <div
          style={{
            position: "absolute",
            top: "32px",
            right: "64px",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(160px, 20vw, 320px)",
            lineHeight: "0.85",
            color: "var(--color-ink)",
            opacity: 0.04,
            fontWeight: 400,
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
          }}
        >
          04
        </div>

        {/* Stage 라벨 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "48px",
            paddingBottom: "12px",
            borderBottom: "var(--border-hair)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            className="label-mono"
            style={{ letterSpacing: "var(--tracking-widest)" }}
          >
            <span style={{ color: "var(--color-wry-red)" }}>STAGE 03</span>
            <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
            <span style={{ color: "var(--color-ash)" }}>05 — THE EVIDENCE</span>
          </div>
          <div className="label-mono" style={{ color: "var(--color-ash)" }}>
            VOL.01 · 04 — 11
          </div>
        </motion.div>

        {/* 빅 타이틀 - 마스크 슬라이드 */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealText
            as="h1"
            splitBy="word"
            stagger={0.06}
            duration={1.0}
            delay={0.2}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(72px, 8vw, 132px)",
              lineHeight: "0.92",
              letterSpacing: "var(--tracking-tight)",
              color: "var(--color-ink)",
              margin: 0,
              fontWeight: 400,
            }}
          >
            Four projects,
          </RevealText>
          <br />
          <RevealText
            as="h1"
            splitBy="word"
            stagger={0.06}
            duration={1.0}
            delay={0.4}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(72px, 8vw, 132px)",
              lineHeight: "0.92",
              letterSpacing: "var(--tracking-tight)",
              color: "var(--color-ash)",
              margin: 0,
              fontWeight: 400,
            }}
          >
            five paintings.
          </RevealText>

          {/* 인트로 본문 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              marginTop: "40px",
              maxWidth: "640px",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "20px",
              lineHeight: "1.5",
              color: "var(--color-ink)",
            }}
          >
            직접 기획하고 개발한 4개의 프로젝트입니다.{" "}
            <em className="accent">
              각 카드에 마우스를 올리면 프로젝트와 연결된 명화를 확인할 수 있습니다.
            </em>
          </motion.div>

          {/* 메타 정보 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            style={{
              marginTop: "32px",
              paddingTop: "12px",
              borderTop: "var(--border-hair)",
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "var(--tracking-wider)",
              color: "var(--color-ash)",
            }}
          >
            <span>N=4 · PROJECTS</span>
            <span>+1 · BRIDGE</span>
            <span>2024 — 2025</span>
            <span>HOVER · CLICK · ZOOM</span>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          4 카드 + 1 Recovery 그리드
          ======================================== */}
      <section
        style={{
          maxWidth: "var(--content-max)",
          margin: "0 auto",
          padding: "0 64px",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "32px",
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}

        {/* 5번째 = Recovery (다리) */}
        <ProjectCard project={recovery} index={4} isRecovery={true} />
      </section>

      {/* ========================================
          푸터
          ======================================== */}
      <footer
        style={{
          maxWidth: "var(--content-max)",
          margin: "80px auto 0",
          padding: "16px 64px 0",
          borderTop: "var(--border-hair)",
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "var(--tracking-wider)",
          color: "var(--color-ash)",
        }}
      >
        <span>04 / 16</span>
        <span>{"\u2193"} STAGE 04 — TWO SOULS · COMING IN BEAT 5</span>
      </footer>
    </main>
  );
}
