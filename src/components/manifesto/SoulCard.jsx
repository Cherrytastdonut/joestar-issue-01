"use client";

/* =========================================================
   SoulCard · 영혼 카드 (zajno 톤)
   ----------------------------------------------------------
   · 진입 마스크 슬라이드 + 단어 단위 텍스트
   · 호버 시 살짝 기울어짐 + 인용구 강조
   · 좌측/우측 영혼이 대칭으로 마주봄
   ========================================================= */

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import RevealText from "@/components/animation/RevealText";

export default function SoulCard({ soul, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reducedMotion = useReducedMotion();
  const [isHover, setIsHover] = useState(false);

  const isLeft = soul.side === "left";
  const tilt = isLeft ? -1.5 : 1.5; // 호버 시 살짝 기울어짐

  return (
    <motion.article
      ref={ref}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      animate={{
        rotateZ: !reducedMotion && isHover ? tilt : 0,
        scale: !reducedMotion && isHover ? 1.02 : 1,
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        background: "var(--color-canvas)",
        border: "var(--border-thin)",
        padding: "32px 28px 28px",
        cursor: "pointer",
        overflow: "hidden",
        transformOrigin: isLeft ? "left center" : "right center",
      }}
    >
      {/* 거대한 배경 번호 */}
      <div
        style={{
          position: "absolute",
          top: "12px",
          [isLeft ? "right" : "left"]: "20px",
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "200px",
          lineHeight: "0.85",
          color: soul.color,
          opacity: 0.06,
          fontWeight: 400,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        {soul.number}
      </div>

      {/* 마스크 슬라이드 - 카드 위로 */}
      <motion.div
        initial={{ y: "100%" }}
        animate={inView ? { y: "-101%" } : { y: "100%" }}
        transition={{
          duration: 0.9,
          delay: 0.2 + index * 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          position: "absolute",
          inset: 0,
          background: soul.color,
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* 라벨 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 1.0 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "var(--tracking-wider)",
            color: soul.color,
            paddingBottom: "8px",
            marginBottom: "20px",
            borderBottom: "var(--border-hair)",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>SOUL · {soul.number}</span>
          <span style={{ color: "var(--color-ash)" }}>{soul.role}</span>
        </motion.div>

        {/* 이름 (한자/원어) */}
        <RevealText
          as="div"
          splitBy="char"
          stagger={0.04}
          delay={1.1 + index * 0.15}
          duration={0.7}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "44px",
            lineHeight: "1.1",
            color: "var(--color-ink)",
            fontWeight: 400,
            marginBottom: "8px",
          }}
        >
          {soul.name}
        </RevealText>

        {/* 로마자 + 한국어 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 1.4 + index * 0.15 }}
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "baseline",
            marginBottom: "4px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "var(--tracking-wider)",
              color: "var(--color-ash)",
            }}
          >
            {soul.nameRomaji}
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "16px",
              color: "var(--color-ash)",
            }}
          >
            ({soul.nameKo})
          </div>
        </motion.div>

        {/* Context */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 1.5 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            letterSpacing: "var(--tracking-wider)",
            color: "var(--color-ash)",
            marginBottom: "32px",
          }}
        >
          {soul.context}
        </motion.div>

        {/* 인용구 - 거대 따옴표 + 본문 */}
        <div style={{ position: "relative", marginBottom: "24px" }}>
          {/* 거대 따옴표 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              inView ? { opacity: isHover ? 0.6 : 0.3, scale: 1 } : { opacity: 0, scale: 0.5 }
            }
            transition={{ duration: 0.6, delay: 1.6 + index * 0.15 }}
            style={{
              position: "absolute",
              top: "-24px",
              left: "-12px",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "100px",
              lineHeight: "1",
              color: soul.color,
              fontWeight: 400,
              pointerEvents: "none",
            }}
          >
            "
          </motion.div>

          {/* 인용구 본문 */}
          <RevealText
            as="div"
            splitBy="word"
            stagger={0.03}
            delay={1.8 + index * 0.15}
            duration={0.8}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "20px",
              lineHeight: "1.5",
              color: "var(--color-ink)",
              paddingLeft: "8px",
            }}
          >
            {soul.quote}
          </RevealText>

          {/* 원어 인용구 (호버 시 등장) */}
          <motion.div
            animate={{
              opacity: isHover ? 1 : 0,
              y: isHover ? 0 : -8,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "13px",
              color: "var(--color-ash)",
              paddingLeft: "8px",
              marginTop: "8px",
            }}
          >
            {soul.quoteOriginal}
          </motion.div>
        </div>

        {/* 교훈 + 적용 (하단) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 2.0 + index * 0.15 }}
          style={{
            paddingTop: "20px",
            borderTop: "var(--border-hair)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "var(--tracking-wider)",
              color: "var(--color-ash)",
              marginBottom: "6px",
            }}
          >
            ↪ LESSON
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              lineHeight: "1.5",
              color: "var(--color-ink)",
              marginBottom: "16px",
            }}
          >
            {soul.lesson}
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "var(--tracking-wider)",
              color: "var(--color-ash)",
              marginBottom: "6px",
            }}
          >
            ↪ APPLIED TO
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontStyle: "italic",
              fontSize: "13px",
              color: soul.color,
            }}
          >
            {soul.appliedTo}
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}