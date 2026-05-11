/* =========================================================
   Manifesto · v11 · clean layout
   ----------------------------------------------------------
   · 고정 사이드 라벨 제거
   · Stage 다리 섹션 정리 (다크/라이트 교차)
   · 모든 Stage 컴포넌트 참조 유지
   ========================================================= */

import Link from "next/link";
import TopNav from "@/components/nav/TopNav";
import SilhouetteGraph from "@/components/manifesto/SilhouetteGraph";
import Stage02Declaration from "@/components/manifesto/Stage02Declaration";
import Stage04Souls from "@/components/manifesto/Stage04Souls";
import Stage05Portrait from "@/components/manifesto/Stage05Portrait";

export const metadata = {
  title: "Manifesto · Lee Kang Geon",
};

export default function ManifestoPage() {
  return (
    <>
      <TopNav />

      <main
        style={{
          background: "var(--color-paper)",
          minHeight: "100vh",
          paddingBottom: "0",
        }}
      >
        {/* ========================================
            STAGE 01 · THE COVER
            ======================================== */}
        <section
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            padding: "48px 64px 80px",
            position: "relative",
          }}
        >
          {/* 배경 챕터 번호 */}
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
            01
          </div>

          {/* Stage 라벨 */}
          <div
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
              <span style={{ color: "var(--color-wry-red)" }}>STAGE 01</span>
              <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
              <span style={{ color: "var(--color-ash)" }}>05 — THE COVER</span>
            </div>
            <div className="label-mono" style={{ color: "var(--color-ash)" }}>
              VOL.01
            </div>
          </div>

          {/* 2열 그리드: 타이틀 + 그래프 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "5fr 7fr",
              gap: "64px",
              alignItems: "end",
              minHeight: "560px",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                height: "100%",
              }}
            >
              <h1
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
                A portfolio
              </h1>
              <h1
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
                in{" "}
                <em className="accent" style={{ fontStyle: "italic" }}>
                  five
                </em>{" "}
                parts
              </h1>

              {/* 인용구 */}
              <div
                style={{
                  marginTop: "40px",
                  paddingLeft: "16px",
                  borderLeft: "2px solid var(--color-wry-red)",
                  maxWidth: "440px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "20px",
                    lineHeight: "1.4",
                    color: "var(--color-ink)",
                  }}
                >
                  런웨이에 오르는 모델은,{" "}
                  <span style={{ color: "var(--color-ash)" }}>
                    다른 모델보다{" "}
                    <em className="accent">0.1cm 다르다.</em>
                  </span>
                </div>
                <div
                  className="label-mono"
                  style={{ marginTop: "8px", color: "var(--color-ash)" }}
                >
                  {"—"} 「악마는 프라다를 입는다」
                </div>
              </div>
            </div>

            <SilhouetteGraph />
          </div>
        </section>

        {/* ========================================
            다리 01 → 02 · 다크 배경
            ======================================== */}
        <div style={{ background: "var(--color-ink)" }}>
          <div
            style={{
              maxWidth: "var(--content-max)",
              margin: "0 auto",
              padding: "32px 64px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div
              className="label-mono"
              style={{ letterSpacing: "var(--tracking-widest)" }}
            >
              <span style={{ color: "var(--color-gold)" }}>STAGE 02</span>
              <span style={{ margin: "0 8px", color: "rgba(255,255,255,0.3)" }}>/</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>05 — THE DECLARATION</span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "18px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Scroll inside the frame to play.
            </div>
          </div>
        </div>

        {/* ========================================
            STAGE 02 · THE DECLARATION (FrameScroll)
            ======================================== */}
        <section
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            padding: "48px 64px 80px",
          }}
        >
          <Stage02Declaration />
        </section>

        {/* ========================================
            다리 02 → 03 · Projects 링크
            ======================================== */}
        <div
          style={{
            borderTop: "var(--border-hair)",
            borderBottom: "var(--border-hair)",
            background: "var(--color-canvas, #F5F2EE)",
          }}
        >
          <div
            style={{
              maxWidth: "var(--content-max)",
              margin: "0 auto",
              padding: "32px 64px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "22px",
                color: "var(--color-ink)",
                lineHeight: "1.4",
                maxWidth: "600px",
              }}
            >
              개발자로 성장하며 직접 기획하고 만든 결과물을 담은 포트폴리오입니다.
            </div>
            <Link
              href="/projects"
              className="label-mono"
              style={{
                color: "var(--color-wry-red)",
                letterSpacing: "var(--tracking-widest)",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              STAGE 03 — THE EVIDENCE {"→"}
            </Link>
          </div>
        </div>

        {/* ========================================
            STAGE 04 · TWO SOULS
            ======================================== */}
        <Stage04Souls />

        {/* ========================================
            다리 04 → 05 · 다크 배경
            ======================================== */}
        <div style={{ background: "var(--color-ink)" }}>
          <div
            style={{
              maxWidth: "var(--content-max)",
              margin: "0 auto",
              padding: "32px 64px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "22px",
                color: "rgba(255,255,255,0.8)",
                lineHeight: "1.4",
                maxWidth: "600px",
              }}
            >
              마지막 챕터에서는 개발자 이강건의 자화상을 담았습니다.
            </div>
            <div
              className="label-mono"
              style={{
                color: "var(--color-gold)",
                letterSpacing: "var(--tracking-widest)",
                whiteSpace: "nowrap",
              }}
            >
              STAGE 05 — THE PORTRAIT {"↓"}
            </div>
          </div>
        </div>

        {/* ========================================
            STAGE 05 · THE PORTRAIT
            ======================================== */}
        <Stage05Portrait />
      </main>
    </>
  );
}
