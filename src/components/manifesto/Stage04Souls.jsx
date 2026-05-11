"use client";

/* =========================================================
   Stage 04 · The Two Souls
   ----------------------------------------------------------
   · 두 영혼이 좌우 대칭으로
   · 가운데 "DEPTH" 거대 글자
   · zajno 톤 인터랙션
   ========================================================= */

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import RevealText from "@/components/animation/RevealText";
import SoulCard from "@/components/manifesto/SoulCard";
import soulsData from "@/content/souls.json";

export default function Stage04Souls() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { souls, destination } = soulsData;

  return (
    <section
      ref={ref}
      style={{
        maxWidth: "var(--content-max)",
        margin: "0 auto",
        padding: "48px 64px 64px",
        position: "relative",
      }}
    >
      {/* 거대 배경 챕터 번호 */}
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
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8 }}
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
        <div className="label-mono" style={{ letterSpacing: "var(--tracking-widest)" }}>
          <span style={{ color: "var(--color-wry-red)" }}>STAGE 04</span>
          <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
          <span style={{ color: "var(--color-ash)" }}>05 — THE TWO SOULS</span>
        </div>
        <div className="label-mono" style={{ color: "var(--color-ash)" }}>
          12 — 14
        </div>
      </motion.div>

      {/* 빅 타이틀 */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: "64px" }}>
        <RevealText
          as="div"
          splitBy="word"
          stagger={0.06}
          delay={0.2}
          duration={1.0}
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
          Two souls,
        </RevealText>
        <br />
        <RevealText
          as="div"
          splitBy="word"
          stagger={0.06}
          delay={0.4}
          duration={1.0}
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
          one direction.
        </RevealText>

        {/* 인트로 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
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
          매체는 다르고 시대는 다르다. 하지만 모두가 향하는 방향은 같다 — {" "}
          <em className="accent">DEPTH</em>.
        </motion.div>
      </div>

      {/* 좌우 영혼 카드 + 가운데 DEPTH */}
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
          alignItems: "stretch",
          marginBottom: "64px",
        }}
      >
        {/* 가운데 DEPTH 글자 (배경 - 두 카드 사이) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 0.06, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.4, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(120px, 14vw, 200px)",
            lineHeight: "1",
            color: "var(--color-ink)",
            fontWeight: 400,
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
            whiteSpace: "nowrap",
          }}
        >
          {destination.label}
        </motion.div>

        {/* 두 카드 */}
        {souls.map((soul, i) => (
          <SoulCard key={soul.id} soul={soul} index={i} />
        ))}
      </div>

      {/* 결론 - 두 영혼의 만남 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.9, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: "32px",
          background: "var(--color-canvas)",
          border: "var(--border-thin)",
          textAlign: "center",
        }}
      >
        <div
          className="label-mono"
          style={{
            color: "var(--color-ash)",
            marginBottom: "16px",
            letterSpacing: "var(--tracking-widest)",
          }}
        >
          ↓ THE CONVERGENCE
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "26px",
            lineHeight: "1.4",
            color: "var(--color-ink)",
            maxWidth: "720px",
            margin: "0 auto",
          }}
        >
          {destination.description}
        </div>
        <div
          style={{
            marginTop: "24px",
            paddingTop: "16px",
            borderTop: "var(--border-hair)",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "20px",
            color: "var(--color-wry-red)",
          }}
        >
          {destination.subtitle}
        </div>
      </motion.div>
    </section>
  );
}