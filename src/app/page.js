/* =========================================================
   HOME · BEAT 1 · 진짜 홈
   ----------------------------------------------------------
   · 상단 메뉴 (TopNav) sticky
   · 중앙 마인드맵 (MindMap)
   · 매거진 마스트헤드 톤
   ========================================================= */

import TopNav from "@/components/nav/TopNav";
import MindMap from "@/components/home/MindMap";

export default function Home() {
  return (
    <>
      <TopNav />

      <main
        style={{
          minHeight: "calc(100vh - 60px)",
          background: "var(--color-paper)",
          padding: "60px 32px",
        }}
      >
        {/* 상단 라벨 */}
        <div
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            paddingBottom: "12px",
            borderBottom: "var(--border-hair)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <div className="label-mono">— THE COVER · MIND MAP</div>
          <div className="label-mono">VOL.01 · ISSUE 01 · SS 26</div>
        </div>

        {/* 인트로 카피 */}
        <div
          style={{
            maxWidth: "var(--content-narrow)",
            margin: "60px auto 40px",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "var(--text-section)",
              lineHeight: "var(--leading-tight)",
              letterSpacing: "var(--tracking-tight)",
              margin: 0,
            }}
          >
            A portfolio
          </h1>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "var(--text-section)",
              lineHeight: "var(--leading-tight)",
              letterSpacing: "var(--tracking-tight)",
              color: "var(--color-ash)",
              margin: "8px 0 0 0",
            }}
          >
            in five parts.
          </h1>

          <p
            className="editorial-body"
            style={{ marginTop: "32px", fontSize: "var(--text-large)" }}
          >
            아래의 마인드맵에서 <em className="accent">노드를 호버</em>하면 확대되고,
            <em className="accent"> 클릭</em>하면 해당 섹션으로 이동합니다. 또는 상단 메뉴에서
            바로 이동할 수도 있습니다.
          </p>
        </div>

        {/* 마인드맵 */}
        <div
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            padding: "20px 0 60px",
          }}
        >
          <MindMap />
        </div>

        {/* 하단 시그니처 */}
        <div
          style={{
            maxWidth: "var(--content-max)",
            margin: "60px auto 0",
            paddingTop: "16px",
            borderTop: "var(--border-hair)",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "var(--tracking-wider)",
            color: "var(--color-ash)",
          }}
        >
          <span>01 · COVER · MIND MAP</span>
          <span>SCROLL ↓ TO EXPLORE</span>
        </div>
      </main>
    </>
  );
}
