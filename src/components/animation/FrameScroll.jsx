"use client";

/* =========================================================
   FrameScroll v6 · 영원한 영화관 + sensitivity prop
   ----------------------------------------------------------
   · v4 동작 그대로 (마우스 호버 잠금, 영원 잠금, ESC 안전망)
   · v5 의 direction prop 도 유지 (forward 기본)
   · v6 추가: sensitivity prop (휠 감도 배율)
       · 기본 1.0 (Stage 02 declaration 등)
       · Stage 05 portrait 에서는 0.45 (더 느리게 = 더 영화적)
   ----------------------------------------------------------
   사용:
     <FrameScroll>{...}</FrameScroll>                          // 기본
     <FrameScroll sensitivity={0.45}>{...}</FrameScroll>       // 절반 속도
     <FrameScroll direction="reverse">{...}</FrameScroll>      // 부호 반전
   ========================================================= */

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function FrameScroll({
  children,
  label = "SCROLL TO PLAY",
  direction = "forward",
  sensitivity = 1.0,
}) {
  const frameRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const rawProgress = useMotionValue(0);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.8,
  });

  const percentText = useTransform(smoothProgress, (v) =>
    `${Math.round(Math.max(0, Math.min(1, v)) * 100)}%`
  );

  const [isActive, setIsActive] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // 휠 가로채기 - 마우스가 프레임 위에 있으면 *항상* 잠금
  useEffect(() => {
    if (reducedMotion) return;

    const frame = frameRef.current;
    if (!frame) return;

    // direction === "reverse" 면 부호 반전
    const sign = direction === "reverse" ? -1 : 1;

    const handleWheel = (e) => {
      // 마우스가 프레임 밖이면 처리 안 함
      if (!isHovering) return;

      const current = rawProgress.get();
      const delta = e.deltaY;

      const isTrackpad = Math.abs(delta) < 50;
      // 기본 감도에 sensitivity prop 곱하기 (작을수록 느림)
      const baseSensitivity = isTrackpad ? 0.0022 : 0.0009;
      const effectiveSensitivity = baseSensitivity * sensitivity;

      const next = current + sign * delta * effectiveSensitivity;

      // ★ 핵심: 경계에서도 unlock 안 함, clamp 만 함
      // 마우스가 프레임 위에 있는 한 항상 페이지 스크롤 차단
      e.preventDefault();
      const clamped = Math.max(0, Math.min(1, next));
      rawProgress.set(clamped);
      setIsActive(true);
    };

    frame.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: false,
    });
    return () => frame.removeEventListener("wheel", handleWheel);
  }, [reducedMotion, isHovering, direction, sensitivity]);

  // 마우스 나가면 즉시 unlock
  useEffect(() => {
    if (!isHovering) {
      setIsActive(false);
    }
  }, [isHovering]);

  // ESC 안전망
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsActive(false);
        setIsHovering(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showHint = !isActive;

  return (
    <div
      ref={frameRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        position: "relative",
        width: "100%",
        background: "var(--color-canvas)",
        border: "var(--border-thin)",
        boxShadow: isActive
          ? "0 12px 40px rgba(26, 24, 20, 0.18)"
          : "0 2px 8px rgba(26, 24, 20, 0.06)",
        transition: "box-shadow 400ms ease",
      }}
    >
      <div style={{ position: "relative" }}>
        {typeof children === "function" ? children(smoothProgress) : children}
      </div>

      {/* 회색 오버레이 + 힌트 */}
      {!reducedMotion && (
        <motion.div
          animate={{
            opacity: showHint ? 1 : 0,
            backgroundColor: showHint
              ? "rgba(95, 94, 90, 0.04)"
              : "rgba(95, 94, 90, 0)",
          }}
          transition={{ duration: 0.4 }}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: "24px",
          }}
        >
          <motion.div
            animate={{ y: showHint ? [0, -4, 0] : 0 }}
            transition={{
              duration: 1.8,
              repeat: showHint ? Infinity : 0,
              ease: "easeInOut",
            }}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "var(--tracking-wider)",
              color: "var(--color-ash)",
              padding: "8px 16px",
              background: "rgba(244, 242, 236, 0.92)",
              border: "var(--border-hair)",
              borderRadius: "2px",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            }}
          >
            {"\u2195"} {label}
          </motion.div>
        </motion.div>
      )}

      {/* LIVE 인디케이터 */}
      <motion.div
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          fontFamily: "var(--font-mono)",
          fontSize: "9px",
          letterSpacing: "var(--tracking-wider)",
          color: "var(--color-wry-red)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          pointerEvents: "none",
        }}
      >
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--color-wry-red)",
          }}
        />
        LIVE · <motion.span>{percentText}</motion.span>
      </motion.div>

      {/* 진행도 바 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "2px",
          background: "rgba(26, 24, 20, 0.08)",
          pointerEvents: "none",
        }}
      >
        <motion.div
          style={{
            height: "100%",
            background: "var(--color-ink)",
            scaleX: smoothProgress,
            originX: 0,
          }}
        />
      </div>
    </div>
  );
}
