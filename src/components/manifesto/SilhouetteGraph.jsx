"use client";

/* =========================================================
   SilhouetteGraph v4 · idle 자전 제거 + 빛 타이밍 sync
   ----------------------------------------------------------
   · idle 자전 제거 (스크롤만으로 회전)
   · 막대 자라기 끝나는 *순간* X자 빛 등장 (텀 0)
   ========================================================= */

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const SILHOUETTES = [
  { idx: 0, height: 280, opacity: 0.30, gradient: "linear-gradient(180deg, transparent 0%, #B4B2A9 30%, #888780 100%)" },
  { idx: 1, height: 320, opacity: 0.38, gradient: "linear-gradient(180deg, transparent 0%, #888780 30%, #5F5E5A 100%)" },
  { idx: 2, height: 300, opacity: 0.45, gradient: "linear-gradient(180deg, transparent 0%, #888780 30%, #5F5E5A 100%)" },
  { idx: 3, height: 360, opacity: 0.55, gradient: "linear-gradient(180deg, transparent 0%, #5F5E5A 30%, #444441 100%)" },
  { idx: 4, height: 340, opacity: 0.65, gradient: "linear-gradient(180deg, transparent 0%, #5F5E5A 30%, #444441 100%)" },
  { idx: 5, height: 380, opacity: 0.78, gradient: "linear-gradient(180deg, transparent 0%, #444441 30%, #2C2C2A 100%)" },
  { idx: 6, height: 480, opacity: 1.0,  gradient: "linear-gradient(180deg, transparent 0%, #1A1814 20%, #0E0B1A 100%)", focus: true },
  { idx: 7, height: 380, opacity: 0.78, gradient: "linear-gradient(180deg, transparent 0%, #444441 30%, #2C2C2A 100%)" },
  { idx: 8, height: 340, opacity: 0.65, gradient: "linear-gradient(180deg, transparent 0%, #5F5E5A 30%, #444441 100%)" },
  { idx: 9, height: 320, opacity: 0.55, gradient: "linear-gradient(180deg, transparent 0%, #5F5E5A 30%, #444441 100%)" },
  { idx: 10, height: 300, opacity: 0.45, gradient: "linear-gradient(180deg, transparent 0%, #888780 30%, #5F5E5A 100%)" },
  { idx: 11, height: 280, opacity: 0.38, gradient: "linear-gradient(180deg, transparent 0%, #B4B2A9 30%, #888780 100%)" },
];

export default function SilhouetteGraph() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 격렬한 스크롤 회전 (3바퀴)
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [0, 1080]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "560px",
      }}
      aria-label="12명의 모델 실루엣 - 가운데 한 명만 빛남"
    >
      {/* 바닥 가이드 라인 */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          bottom: "0",
          left: 0,
          right: 0,
          height: "1px",
          background: "var(--color-ink)",
          transformOrigin: "left",
        }}
      />

      {/* 12 막대 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "8px",
          height: "100%",
          paddingBottom: "1px",
        }}
      >
        {SILHOUETTES.map((sil, i) => (
          <SilhouetteBar
            key={sil.idx}
            sil={sil}
            index={i}
            scrollRotation={scrollRotation}
          />
        ))}
      </div>

      {/* 우상단 라벨 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        style={{
          position: "absolute",
          top: "12px",
          right: "0",
          fontFamily: "var(--font-mono)",
          fontSize: "9px",
          letterSpacing: "var(--tracking-wider)",
          color: "var(--color-ash)",
        }}
      >
        ↑ N=12 · FOCUSED N=01 · ME
      </motion.div>

      {/* 좌상단 데이터 라벨 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        style={{
          position: "absolute",
          top: "12px",
          left: "0",
          fontFamily: "var(--font-mono)",
          fontSize: "9px",
          letterSpacing: "var(--tracking-wider)",
          color: "var(--color-ash)",
        }}
      >
        FIG.01 · THE RUNWAY
      </motion.div>
    </div>
  );
}

/* ========== 막대 한 개 ========== */
function SilhouetteBar({ sil, index, scrollRotation }) {
  const isFocus = sil.focus;

  // 가운데 막대일수록 늦게 시작 + 천천히 자람
  const distanceFromCenter = Math.abs(index - 5.5);
  const baseDelay = 0.2 + (5.5 - distanceFromCenter) * 0.05;
  const growDuration = 1.2 + (5.5 - distanceFromCenter) * 0.15;

  // ★ 빛 타이밍 = 막대 자라기 끝나는 *정확히 같은 순간*
  const lightDelay = baseDelay + growDuration;

  return (
    <div
      style={{
        position: "relative",
        width: isFocus ? "30px" : "22px",
        height: `${sil.height}px`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* 막대 본체 - 주우욱 자라남 */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: growDuration,
          delay: baseDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          width: "100%",
          height: "100%",
          background: sil.gradient,
          opacity: sil.opacity,
          borderRadius: isFocus ? "15px 15px 0 0" : "11px 11px 0 0",
          transformOrigin: "bottom",
        }}
      />

      {/* X자 빛 - 가운데 막대에만, 자라기 끝나는 순간 */}
      {isFocus && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.7,
            delay: lightDelay, // ← 막대 자라기 끝나는 정확한 순간
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: "absolute",
            top: "-32px",
            width: "0",
            height: "0",
            zIndex: 2,
          }}
        >
          <FocusXStar scrollRotation={scrollRotation} />
        </motion.div>
      )}

      {/* 가운데 막대 라벨 (ME) */}
      {isFocus && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: lightDelay + 0.4 }}
          style={{
            position: "absolute",
            bottom: "-22px",
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            letterSpacing: "var(--tracking-wider)",
            color: "var(--color-wry-red)",
            whiteSpace: "nowrap",
          }}
        >
          ↑ ME
        </motion.div>
      )}
    </div>
  );
}

/* ========== 가운데 X자 빛 (idle 자전 제거) ========== */
function FocusXStar({ scrollRotation }) {
  const size = 56;
  const beamLength = size * 1.6;
  const beamWidth = 2.5;

  return (
    // ★ 외부 자전 wrapper 제거 - 스크롤 회전만
    <motion.div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        transform: "translate(-50%, -50%)",
        width: `${size}px`,
        height: `${size}px`,
        rotate: scrollRotation, // ★ 스크롤만으로 회전
      }}
    >
      {/* 가운데 빛 핵 */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 2.0,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "12px",
          height: "12px",
          background: "var(--color-gold)",
          borderRadius: "50%",
          boxShadow:
            "0 0 24px rgba(252, 222, 90, 1), 0 0 48px rgba(252, 222, 90, 0.6), 0 0 80px rgba(252, 222, 90, 0.3)",
          zIndex: 2,
        }}
      />

      {/* 4 빛줄기 */}
      {/* 수직 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: `${beamWidth}px`,
          height: `${beamLength}px`,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(252, 222, 90, 1) 50%, transparent 100%)",
        }}
      />
      {/* 수평 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: `${beamLength}px`,
          height: `${beamWidth}px`,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(252, 222, 90, 1) 50%, transparent 100%)",
        }}
      />
      {/* 대각선 1 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(45deg)",
          width: `${beamWidth * 0.7}px`,
          height: `${beamLength * 0.85}px`,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(252, 222, 90, 0.7) 50%, transparent 100%)",
        }}
      />
      {/* 대각선 2 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(-45deg)",
          width: `${beamWidth * 0.7}px`,
          height: `${beamLength * 0.85}px`,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(252, 222, 90, 0.7) 50%, transparent 100%)",
        }}
      />

      {/* 펄스 링 1 */}
      <motion.div
        animate={{
          scale: [1, 2.5, 1],
          opacity: [0.6, 0, 0.6],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "20px",
          height: "20px",
          border: "1.5px solid var(--color-gold)",
          borderRadius: "50%",
        }}
      />

      {/* 펄스 링 2 (시차) */}
      <motion.div
        animate={{
          scale: [1, 2.5, 1],
          opacity: [0.4, 0, 0.4],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          delay: 1.2,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "20px",
          height: "20px",
          border: "1px solid var(--color-gold)",
          borderRadius: "50%",
        }}
      />
    </motion.div>
  );
}