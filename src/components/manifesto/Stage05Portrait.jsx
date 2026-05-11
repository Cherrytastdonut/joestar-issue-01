"use client";

/* =========================================================
   Stage05Portrait · v4 · BEAT 6 · 자화상 → 눈동자 → 코드
   ----------------------------------------------------------
   v4 변경 (Joestar 3차 피드백):
   · 후반 페이싱 완화 (62% 이후 빨라지는 느낌 fix)
       · 카메라 ease 곡선 1.7 → 1.4 (후반 가속 완화)
       · pan 곡선 2.2 → 1.8 (더 균일)
       · 큐 4 "무엇이?" hold 8% → 14% (62~78%)
       · 코드 진입 72% → 78% (큐 4 충분히 호흡 후)
       · 자화상 fade out 65~85% → 70~88% (코드와 동기)
       · 검은 배경 55~78% → 60~80% (자연스러운 전환)
   · 코드 캡션 위치 top 56 → 88 (한 번 더 아래)
   ----------------------------------------------------------
   v3 변경:
   · direction reverse 제거, sensitivity 0.45 적용
   · GOLD 배경 완전 불투명 (rgb 1.0)
   · 코드 에디터 GOLD 진입 전 fade out
   · 검은 배경 GOLD 와 함께 사라짐
   ----------------------------------------------------------
   타임라인 (v4):
     0~18%   자화상 전체 / Albrecht Dürer 1500
     20~40%  얼굴 / 28세에 그렸다
     42~60%  눈 / 그가 본 것은 자기 자신이었다
     62~78%  동공 / 그 안에 무엇이 있는가? (★ 14% hold)
     78~90%  코드 에디터 + 캡션 "그 안엔, 코드가 있었다." (top 88)
     92~100% GOLD MOMENT "그게 나, 이강건이다." (불투명)
   ----------------------------------------------------------
   주의:
   · @react-three/fiber, @react-three/drei, three 이미 설치됨
   · 자화상 이미지: /paintings/05-durer-self-portrait.jpg
   · 눈동자 타겟 좌표 (이미지 정규화): x=0.55, y=0.27
   · JSX 화살표 모두 escape
   ========================================================= */

import { Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import {
  motion,
  useTransform,
} from "framer-motion";
import FrameScroll from "@/components/animation/FrameScroll";

/* ======================================================
   THREE.JS 씬 (자화상 + 카메라 줌)
   ====================================================== */

function PortraitPlane() {
  // 자화상 텍스처 로드
  const texture = useLoader(
    TextureLoader,
    "/paintings/05-durer-self-portrait.jpg"
  );

  // 자화상 비율 (1500 자화상은 대략 49 × 67 cm, 비율 0.73)
  const planeWidth = 4.5;
  const planeHeight = 6.2;

  return (
    <mesh position={[0, 0, 0]}>
      <planeGeometry args={[planeWidth, planeHeight]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

/* ======================================================
   메인 Stage 05
   ====================================================== */

export default function Stage05Portrait() {
  return (
    <section
      style={{
        maxWidth: "var(--content-max)",
        margin: "0 auto",
        padding: "48px 64px 80px",
        position: "relative",
      }}
    >
      {/* 거대 배경 챕터 번호 05 */}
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
        05
      </div>

      {/* Stage 라벨 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "32px",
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
          <span style={{ color: "var(--color-wry-red)" }}>STAGE 05</span>
          <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
          <span style={{ color: "var(--color-ash)" }}>05 {"\u2014"} THE PORTRAIT</span>
        </div>
        <div className="label-mono" style={{ color: "var(--color-ash)" }}>
          12{"\u2033"} SEQUENCE
        </div>
      </div>

      {/* 빅 타이틀 */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: "32px" }}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(56px, 7vw, 112px)",
            lineHeight: "0.92",
            letterSpacing: "var(--tracking-tight)",
            color: "var(--color-ink)",
            margin: 0,
            fontWeight: 400,
          }}
        >
          The portrait,
        </h2>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(56px, 7vw, 112px)",
            lineHeight: "0.92",
            letterSpacing: "var(--tracking-tight)",
            color: "var(--color-ash)",
            margin: 0,
            fontWeight: 400,
          }}
        >
          and what's <em className="accent">inside.</em>
        </h2>

        <div
          style={{
            marginTop: "32px",
            maxWidth: "640px",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "20px",
            lineHeight: "1.5",
            color: "var(--color-ink)",
          }}
        >
          뒤러는 자기 자신을 그렸다. {" "}
          <em className="accent">
            그럼 내 안에는 무엇이 있었는지, 12 초 동안 들여다본다.
          </em>
        </div>
      </div>

      {/* ============================================
          FrameScroll · 12 초 시퀀스
          (forward 기본 / sensitivity 0.45 = 절반 감도)
          ============================================ */}
      <FrameScroll label="SCROLL TO ENTER" sensitivity={0.45}>
        {(progress) => (
          <PortraitSequence progress={progress} />
        )}
      </FrameScroll>

      {/* ============================================
          EPILOGUE (FrameScroll 외부)
          ============================================ */}
      <Epilogue />
    </section>
  );
}

/* ======================================================
   FrameScroll 안의 시퀀스 (Three.js + 큐)
   ====================================================== */

function PortraitSequence({ progress }) {
  // 배경 어두움 (50% 이후 동공 안으로 들어가면서 검어짐)
  // v4: 45~75% (큐 4 진입할 때 거의 다 어두움)
  const darkness = useTransform(progress, [0.45, 0.75], [0, 1]);

  // 코드 에디터 페이드인 (78% ~ 88%) → GOLD 진입 전 fade out (90% ~ 92%)
  // ★ v4: 큐 4 와 안 겹치게 76 → 78, fade 구간 짧게 압축
  const codeOpacity = useTransform(
    progress,
    [0.78, 0.88, 0.90, 0.92],
    [0, 1, 1, 0]
  );
  const codeScale = useTransform(progress, [0.78, 0.88], [0.92, 1]);

  // 코드 캡션 ("그 안엔, 코드가 있었다.") - 코드 등장과 함께 살짝 먼저
  // v4: 80~89% (10% hold)
  const codeCaptionOpacity = useTransform(
    progress,
    [0.80, 0.84, 0.89, 0.91],
    [0, 1, 1, 0]
  );

  // GOLD MOMENT (92% ~ 100%) - 완전 불투명 패널이 들어옴
  const goldOpacity = useTransform(progress, [0.92, 1.0], [0, 1]);

  // 자화상 fade out (코드가 들어올 때)
  // v4: 70~88% (코드 진입 78% 와 동기화)
  const portraitOpacity = useTransform(progress, [0.70, 0.88], [1, 0]);

  // 검은 배경 (코드 진입 시 등장 → GOLD 진입 시 사라짐)
  // v4: 코드와 동기화 (60~80% 등장, 92~100% fade out)
  const blackBgFinalOpacity = useTransform(
    progress,
    [0.60, 0.80, 0.92, 1.0],
    [0, 1, 1, 0]
  );

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 10",
        background: "var(--color-ink)",
        overflow: "hidden",
      }}
    >
      {/* THREE.JS CANVAS */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          opacity: portraitOpacity,
        }}
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.5], fov: 35, near: 0.1, far: 100 }}
          style={{ width: "100%", height: "100%", background: "#0E0B1A" }}
        >
          <Suspense fallback={null}>
            <PortraitPlane />
            <DollyController progress={progress} />
          </Suspense>
        </Canvas>
      </motion.div>

      {/* 어두운 비네팅 (동공 안 효과) */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.85) 100%)",
          opacity: darkness,
          pointerEvents: "none",
        }}
      />

      {/* 검은 배경 (코드 에디터 진입 시 → GOLD 진입 시 사라짐) */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: "#0E0B1A",
          opacity: blackBgFinalOpacity,
          pointerEvents: "none",
        }}
      />

      {/* ============================================
          본문 큐 (5 단계 cross-fade)
          ============================================ */}
      <CueLayer progress={progress} />

      {/* ============================================
          코드 에디터 (72% ~ 88%)
          ============================================ */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: codeOpacity,
          scale: codeScale,
          pointerEvents: "none",
        }}
      >
        <CodeEditor />
      </motion.div>

      {/* 코드 등장 시 캡션 (자막 4 → 코드 → GOLD 흐름 명확화)
          v4: top 56 → 88 (한 번 더 아래로) */}
      <motion.div
        style={{
          position: "absolute",
          top: "88px",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: codeCaptionOpacity,
          pointerEvents: "none",
          zIndex: 6,
          textAlign: "center",
          maxWidth: "80%",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "22px",
            color: "rgba(255, 255, 255, 0.85)",
            lineHeight: "1.3",
            display: "block",
          }}
        >
          그 안엔, {" "}
          <em style={{ color: "var(--color-gold)" }}>코드가 있었다.</em>
        </span>
      </motion.div>

      {/* ============================================
          GOLD MOMENT (92% ~ 100%)
          v3: 배경 완전 불투명 (rgba 1.0) + 위에 zIndex 박아 모든 것 덮음
          ============================================ */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgb(252, 222, 90) 0%, rgb(250, 215, 70) 100%)",
          opacity: goldOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 32px",
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        <div
          className="label-mono"
          style={{
            color: "var(--color-wry-red)",
            letterSpacing: "var(--tracking-widest)",
            marginBottom: "24px",
          }}
        >
          {"\u2014\u2014\u2014\u2014"} 100% {"\u2014\u2014\u2014\u2014"}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(48px, 6vw, 96px)",
            lineHeight: "1.05",
            color: "var(--color-ink)",
            textAlign: "center",
            fontWeight: 400,
            maxWidth: "900px",
          }}
        >
          그게 나, {" "}
          <span style={{ color: "var(--color-wry-red)" }}>이강건</span>이다.
        </div>
      </motion.div>
    </div>
  );
}

/* ======================================================
   카메라 컨트롤러 (Three.js 안에서만 작동)
   ====================================================== */

function DollyController({ progress }) {
  useFrame(({ camera }) => {
    if (!progress) return;
    const p = progress.get();

    // 자화상 plane 4.5 × 6.2, 오른쪽 눈 동공 (정규화 0.55, 0.27)
    const eyeX = 0.225;
    const eyeY = 1.426;

    // 카메라 z: 6.5 (전체) → 0.12 (동공 안)
    // v4: 곡선 1.7 → 1.4 (후반 가속 완화 = 균일하게)
    const zoomCurve = Math.pow(p, 1.4);
    camera.position.z = 6.5 - zoomCurve * 6.38;

    // 카메라 x, y: 12% 까지 정지, 이후 눈으로 이동
    // v4: pan 곡선 2.2 → 1.8 (더 균일)
    const panP = Math.max(0, (p - 0.12) / 0.88);
    const panEase = 1 - Math.pow(1 - panP, 1.8);
    camera.position.x = panEase * eyeX;
    camera.position.y = panEase * eyeY;
    camera.lookAt(panEase * eyeX, panEase * eyeY, 0);
    camera.updateProjectionMatrix();
  });
  return null;
}

/* ======================================================
   본문 큐 레이어 (5 단계)
   ====================================================== */

function CueLayer({ progress }) {
  // 큐 1: 0~18% "Albrecht Dürer · 1500" (hold 14%)
  const cue1Opacity = useTransform(
    progress,
    [0, 0.04, 0.18, 0.22],
    [0, 1, 1, 0]
  );
  // 큐 2: 20~40% "28세에 그린 자화상" (hold 18%)
  const cue2Opacity = useTransform(
    progress,
    [0.20, 0.24, 0.40, 0.44],
    [0, 1, 1, 0]
  );
  // 큐 3: 42~60% "그가 본 것은 자기 자신이었다" (hold 16%)
  const cue3Opacity = useTransform(
    progress,
    [0.42, 0.46, 0.60, 0.64],
    [0, 1, 1, 0]
  );
  // 큐 4: 62~78% "그 안에 무엇이 있는가?" (hold 14% - v4: 8% 에서 14% 로)
  const cue4Opacity = useTransform(
    progress,
    [0.62, 0.66, 0.78, 0.81],
    [0, 1, 1, 0]
  );

  return (
    <>
      <Cue progress={progress} opacity={cue1Opacity} position="bottom-left">
        <span className="label-mono" style={{ color: "rgba(255,255,255,0.6)" }}>
          ALBRECHT D{"\u00DC"}RER
        </span>
        <br />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "32px",
            color: "rgba(255,255,255,0.95)",
            lineHeight: "1.1",
          }}
        >
          Self-Portrait, 1500
        </span>
      </Cue>

      <Cue progress={progress} opacity={cue2Opacity} position="bottom-left">
        <span className="label-mono" style={{ color: "rgba(255,255,255,0.6)" }}>
          AGE TWENTY-EIGHT
        </span>
        <br />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "28px",
            color: "rgba(255,255,255,0.95)",
            lineHeight: "1.2",
          }}
        >
          28세에, 그는 자기 자신을 그렸다.
        </span>
      </Cue>

      <Cue progress={progress} opacity={cue3Opacity} position="center-bottom">
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "32px",
            color: "rgba(255,255,255,0.95)",
            lineHeight: "1.2",
            textAlign: "center",
            display: "block",
          }}
        >
          그가 본 것은,{" "}
          <em style={{ color: "var(--color-gold)" }}>자기 자신이었다.</em>
        </span>
      </Cue>

      <Cue progress={progress} opacity={cue4Opacity} position="center">
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "40px",
            color: "rgba(255,255,255,0.92)",
            lineHeight: "1.2",
            textAlign: "center",
            display: "block",
          }}
        >
          그럼 내 안에는 {" "}
          <em style={{ color: "var(--color-wry-red)" }}>무엇이</em>{" "}
          있는가?
        </span>
      </Cue>
    </>
  );
}

function Cue({ children, opacity, position }) {
  const positionStyles = {
    "bottom-left": {
      bottom: "32px",
      left: "32px",
      maxWidth: "60%",
    },
    "center-bottom": {
      bottom: "48px",
      left: "50%",
      transform: "translateX(-50%)",
      maxWidth: "80%",
    },
    "center": {
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      maxWidth: "80%",
    },
  };

  return (
    <motion.div
      style={{
        position: "absolute",
        opacity,
        pointerEvents: "none",
        zIndex: 5,
        ...positionStyles[position],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ======================================================
   코드 에디터 (VS Code 모방, 동공 안 페이드인)
   ====================================================== */

function CodeEditor() {
  return (
    <div
      style={{
        width: "min(720px, 88%)",
        background: "#1A1814",
        border: "1px solid rgba(252, 222, 90, 0.2)",
        borderRadius: "6px",
        boxShadow: "0 0 80px rgba(252, 222, 90, 0.15)",
        overflow: "hidden",
        fontFamily: "var(--font-mono)",
      }}
    >
      {/* 에디터 상단 바 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px 16px",
          background: "#0E0B1A",
          borderBottom: "1px solid rgba(252, 222, 90, 0.1)",
          gap: "8px",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#FF5F57",
          }}
        />
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#FEBC2E",
          }}
        />
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#28C840",
          }}
        />
        <span
          style={{
            marginLeft: "16px",
            fontSize: "11px",
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "1px",
          }}
        >
          lee-kang-geon.ts {"\u2014"} pupil/inside
        </span>
      </div>

      {/* 코드 본문 */}
      <pre
        style={{
          margin: 0,
          padding: "20px 24px 24px",
          fontSize: "13px",
          lineHeight: "1.65",
          color: "#E8E4D8",
          fontFamily: "var(--font-mono)",
          tabSize: 2,
        }}
      >
        <CodeLine n={1} indent={0}>
          <Tk c="#7F77DD">interface</Tk> <Tk c="#FCDE5A">Engineer</Tk>{" "}
          <Tk c="#E8E4D8">{"{"}</Tk>
        </CodeLine>
        <CodeLine n={2} indent={1}>
          <Tk c="#A8B2D1">name</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#7FB069">"Lee Kang Geon"</Tk>
          <Tk c="#E8E4D8">;</Tk>
        </CodeLine>
        <CodeLine n={3} indent={1}>
          <Tk c="#A8B2D1">based</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#7FB069">"Seoul, Korea"</Tk>
          <Tk c="#E8E4D8">;</Tk>
        </CodeLine>
        <CodeLine n={4} indent={1}>
          <Tk c="#A8B2D1">stack</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#E8E4D8">[</Tk>
        </CodeLine>
        <CodeLine n={5} indent={2}>
          <Tk c="#7FB069">"Python"</Tk>
          <Tk c="#E8E4D8">,</Tk>{" "}
          <Tk c="#7FB069">"Node.js"</Tk>
          <Tk c="#E8E4D8">,</Tk>{" "}
          <Tk c="#7FB069">"AWS"</Tk>
          <Tk c="#E8E4D8">,</Tk>
        </CodeLine>
        <CodeLine n={6} indent={2}>
          <Tk c="#7FB069">"Docker"</Tk>
          <Tk c="#E8E4D8">,</Tk>{" "}
          <Tk c="#7FB069">"Kubernetes"</Tk>
          <Tk c="#E8E4D8">,</Tk>
        </CodeLine>
        <CodeLine n={7} indent={1}>
          <Tk c="#E8E4D8">];</Tk>
        </CodeLine>
        <CodeLine n={8} indent={1}>
          <Tk c="#A8B2D1">building</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#7FB069">"systems that help people"</Tk>
          <Tk c="#E8E4D8">;</Tk>
        </CodeLine>
        <CodeLine n={9} indent={1}>
          <Tk c="#A8B2D1">since</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#FCDE5A">2024</Tk>
          <Tk c="#E8E4D8">;</Tk>{" "}
          <Tk c="#5F5E5A">{"// 18 months ago I didn't know what 'function' meant"}</Tk>
        </CodeLine>
        <CodeLine n={10} indent={0}>
          <Tk c="#E8E4D8">{"}"}</Tk>
        </CodeLine>
        <CodeLine n={11} indent={0}>
          {"\u00A0"}
        </CodeLine>
        <CodeLine n={12} indent={0}>
          <Tk c="#7F77DD">const</Tk>{" "}
          <Tk c="#FCDE5A">me</Tk>
          <Tk c="#E8E4D8">:</Tk>{" "}
          <Tk c="#FCDE5A">Engineer</Tk>{" "}
          <Tk c="#E8E4D8">=</Tk>{" "}
          <Tk c="#7F77DD">{"{ ... }"}</Tk>
          <Tk c="#E8E4D8">;</Tk>
        </CodeLine>
        <CodeLine n={13} indent={0}>
          <Tk c="#5F5E5A">{"// "}</Tk>
          <Tk c="#C0392B">{"\u25B6"}</Tk>{" "}
          <Tk c="#E8E4D8">await me.next()</Tk>
        </CodeLine>
      </pre>
    </div>
  );
}

function CodeLine({ children, n, indent }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <span
        style={{
          width: "28px",
          color: "rgba(255,255,255,0.25)",
          fontSize: "11px",
          textAlign: "right",
          paddingRight: "12px",
          userSelect: "none",
          flexShrink: 0,
        }}
      >
        {n}
      </span>
      <span style={{ paddingLeft: `${indent * 16}px`, flex: 1 }}>
        {children}
      </span>
    </div>
  );
}

function Tk({ children, c }) {
  return <span style={{ color: c }}>{children}</span>;
}

/* ======================================================
   EPILOGUE (FrameScroll 외부)
   ====================================================== */

function Epilogue() {
  return (
    <div
      style={{
        marginTop: "80px",
        paddingTop: "48px",
        borderTop: "var(--border-thin)",
        position: "relative",
      }}
    >
      {/* 큰 글자 */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(40px, 5vw, 72px)",
          lineHeight: "1.1",
          letterSpacing: "var(--tracking-tight)",
          color: "var(--color-ink)",
          margin: 0,
          fontWeight: 400,
          maxWidth: "1000px",
        }}
      >
        이 사이트는 자기소개가 아닙니다.
      </h3>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(40px, 5vw, 72px)",
          lineHeight: "1.1",
          letterSpacing: "var(--tracking-tight)",
          color: "var(--color-wry-red)",
          margin: "8px 0 0",
          fontWeight: 400,
        }}
      >
        제품 견본입니다.
      </h3>

      {/* italic 마무리 */}
      <div
        style={{
          marginTop: "40px",
          paddingTop: "24px",
          borderTop: "var(--border-hair)",
          maxWidth: "720px",
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "20px",
          lineHeight: "1.5",
          color: "var(--color-ash)",
        }}
      >
        진짜의 깊이는, {" "}
        <em className="accent">
          그 자리에 있던 사람의 손끝에서만 나옵니다.
        </em>
      </div>

      {/* CONTACT 카드 4개 */}
      <ContactCards />

      {/* 서명 */}
      <div
        style={{
          marginTop: "64px",
          paddingTop: "16px",
          borderTop: "var(--border-hair)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "var(--tracking-wider)",
          color: "var(--color-ash)",
        }}
      >
        <span>designed and built by the subject {"\u2014"} seoul, korea</span>
        <span>Lee Kang Geon · An Issue · 16 / 16</span>
      </div>
    </div>
  );
}

/* ======================================================
   CONTACT 카드 4개
   ====================================================== */

function ContactCards() {
  const cards = [
    {
      n: "01",
      label: "GITHUB",
      value: "Cherrytastdonut",
      href: "https://github.com/Cherrytastdonut",
      gold: false,
    },
    {
      n: "02",
      label: "EMAIL",
      value: "ppdpp9988@gmail.com",
      href: "/contact",
      gold: false,
    },
    {
      n: "03",
      label: "RESUME",
      value: "\uc774\uac15\uac74 \uc774\ub825\uc11c.pdf",
      href: "/resume.pdf",
      download: "\uc774\uac15\uac74_\uc774\ub825\uc11c.pdf",
      gold: false,
    },
    {
      n: "04",
      label: "COMMISSION",
      value: "의뢰 받음",
      href: "/contact",
      gold: true,
    },
  ];

  return (
    <div
      style={{
        marginTop: "64px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "16px",
      }}
    >
      {cards.map((c) => (
        <ContactCard key={c.n} card={c} />
      ))}
    </div>
  );
}

function ContactCard({ card }) {
  return (
    <a
      href={card.href}
      download={card.download || undefined}
      target={card.href.startsWith("http") ? "_blank" : undefined}
      rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
      style={{
        position: "relative",
        display: "block",
        padding: "24px",
        background: card.gold ? "var(--color-gold)" : "var(--color-canvas)",
        border: card.gold ? "var(--border-bold)" : "var(--border-thin)",
        textDecoration: "none",
        color: "var(--color-ink)",
        transition: "transform 240ms ease, box-shadow 240ms ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = card.gold
          ? "0 8px 24px rgba(252, 222, 90, 0.4)"
          : "0 8px 24px rgba(26, 24, 20, 0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "12px",
        }}
      >
        <span
          className="label-mono"
          style={{
            color: "var(--color-ash)",
            letterSpacing: "var(--tracking-widest)",
          }}
        >
          {card.n}
        </span>
        <span
          className="label-mono"
          style={{
            color: card.gold ? "var(--color-wry-red)" : "var(--color-ash)",
            letterSpacing: "var(--tracking-widest)",
          }}
        >
          {card.label}
          {card.gold ? " \u2605" : ""}
        </span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "20px",
          lineHeight: "1.2",
          color: "var(--color-ink)",
          marginBottom: "8px",
          wordBreak: "break-all",
        }}
      >
        {card.value}
      </div>
      <div
        className="label-mono"
        style={{ color: card.gold ? "var(--color-ink)" : "var(--color-wry-red)" }}
      >
        {"\u2192"}
      </div>
    </a>
  );
}
