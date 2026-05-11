"use client";

/* =========================================================
   Stage 02 · Declaration · v5
   ----------------------------------------------------------
   · 좌상단 % 라벨 제거 (하단 진행도 바와 중복)
   · 그리드 가이드선만 유지 (서브틀)
   · HOLD zones + 글자 빛 그대로
   ========================================================= */

import { motion, useTransform } from "framer-motion";
import FrameScroll from "@/components/animation/FrameScroll";

const CHARS = [
  { ch: "A",  scatterX: -180, scatterY: -40, scatterR: -12, side: "left" },
  { ch: " ",  scatterX:    0, scatterY:   0, scatterR:   0, side: "left" },
  { ch: "r",  scatterX:  -90, scatterY:  60, scatterR:   8, side: "left" },
  { ch: "u",  scatterX:  -30, scatterY: -50, scatterR:  -5, side: "left" },
  { ch: "n",  scatterX:   40, scatterY:  70, scatterR:  15, side: "left" },
  { ch: " ",  scatterX:    0, scatterY:   0, scatterR:   0, side: "right" },
  { ch: "w",  scatterX:  100, scatterY: -60, scatterR:  -8, side: "right" },
  { ch: "a",  scatterX:  150, scatterY:  50, scatterR:  20, side: "right" },
  { ch: "y",  scatterX:  200, scatterY: -30, scatterR: -15, side: "right" },
  { ch: " ",  scatterX:    0, scatterY:   0, scatterR:   0, side: "right" },
  { ch: "o",  scatterX: -120, scatterY:  80, scatterR:  10, side: "right" },
  { ch: "f",  scatterX:   80, scatterY: -70, scatterR: -12, side: "right" },
  { ch: " ",  scatterX:    0, scatterY:   0, scatterR:   0, side: "right" },
  { ch: "o",  scatterX: -160, scatterY: -50, scatterR:   6, side: "right" },
  { ch: "n",  scatterX:   60, scatterY:  90, scatterR: -18, side: "right" },
  { ch: "e",  scatterX:  140, scatterY: -40, scatterR:  14, side: "right" },
  { ch: ".",  scatterX:  200, scatterY:  60, scatterR: -10, side: "right" },
];

export default function Stage02Declaration() {
  return (
    <FrameScroll label="SCROLL TO PLAY">
      {(progress) => (
        <div
          style={{
            minHeight: "560px",
            padding: "48px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* 그리드 가이드선만 유지 */}
          <GridGuides progress={progress} />

          {/* 워프 영역 */}
          <div
            style={{
              minHeight: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "nowrap",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "84px",
                lineHeight: "1",
                letterSpacing: "var(--tracking-tight)",
                color: "var(--color-ink)",
              }}
              aria-label="A runway of one."
            >
              {CHARS.map((data, i) => (
                <ScrollChar key={i} data={data} progress={progress} />
              ))}
            </div>
          </div>

          {/* 본문 */}
          <ScrollBody progress={progress} />
        </div>
      )}
    </FrameScroll>
  );
}

/* ========== 글자별 ========== */
function ScrollChar({ data, progress }) {
  const targetX = data.side === "left" ? -120 : 120;

  const x = useTransform(
    progress,
    [0, 0.25, 0.45, 0.60, 0.80, 1.0],
    [data.scatterX, data.scatterX, 0, 0, targetX, targetX]
  );
  const y = useTransform(
    progress,
    [0, 0.25, 0.45, 1.0],
    [data.scatterY, data.scatterY, 0, 0]
  );
  const rotate = useTransform(
    progress,
    [0, 0.25, 0.45, 1.0],
    [data.scatterR, data.scatterR, 0, 0]
  );
  const opacity = useTransform(
    progress,
    [0, 0.25, 0.45],
    [0.55, 0.65, 1]
  );
  const textShadow = useTransform(
    progress,
    [0.45, 0.60, 0.80],
    [
      "0 0 0px rgba(252, 222, 90, 0)",
      "0 0 12px rgba(252, 222, 90, 0.3)",
      "0 0 0px rgba(252, 222, 90, 0)",
    ]
  );

  return (
    <motion.span
      style={{
        display: "inline-block",
        whiteSpace: "pre",
        x,
        y,
        rotate,
        opacity,
        textShadow,
      }}
    >
      {data.ch}
    </motion.span>
  );
}

/* ========== 본문 ========== */
function ScrollBody({ progress }) {
  const opacity = useTransform(progress, [0.78, 0.92], [0, 1]);
  const y = useTransform(progress, [0.78, 0.92], [16, 0]);
  const borderOpacity = useTransform(progress, [0.75, 0.85], [0, 1]);

  return (
    <motion.div
      style={{
        maxWidth: "640px",
        margin: "32px auto 0",
        paddingTop: "20px",
        opacity,
        y,
        position: "relative",
        zIndex: 2,
      }}
    >
      <motion.div
        style={{
          height: "0.5px",
          background: "var(--color-ink)",
          opacity: borderOpacity,
          marginBottom: "20px",
        }}
      />
      <p
        className="editorial-body"
        style={{ fontSize: "16px", textAlign: "center" }}
      >
        18개월 전, 프로그래밍이라는 단어조차 낯설었습니다. ChatGPT가 세상에 나왔을 때,{" "}
        <em className="accent">
          AI를 사용하는 사람이 아니라 직접 만드는 개발자가 되고 싶다고 생각했습니다.
        </em>
      </p>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          lineHeight: "var(--leading-relaxed)",
          textAlign: "center",
          marginTop: "16px",
          color: "var(--color-ash)",
          fontStyle: "italic",
        }}
      >
        그 생각 하나가 지금 이 포트폴리오로 이어졌습니다.
      </p>
    </motion.div>
  );
}

/* ========== 그리드 가이드선 ========== */
function GridGuides({ progress }) {
  const opacity = useTransform(
    progress,
    [0.4, 0.5, 0.75, 0.85],
    [0, 0.4, 0.4, 0]
  );

  return (
    <motion.div
      style={{
        position: "absolute",
        inset: "32px",
        opacity,
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: "1px",
          borderLeft: "0.5px dashed rgba(26, 24, 20, 0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: "1px",
          borderTop: "0.5px dashed rgba(26, 24, 20, 0.2)",
        }}
      />
    </motion.div>
  );
}