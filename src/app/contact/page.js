/* =========================================================
   Contact · BEAT 1 · placeholder
   ----------------------------------------------------------
   · 다음 BEAT 에서 진짜 콘텐츠로 채워질 예정
   ========================================================= */

import TopNav from "@/components/nav/TopNav";

export const metadata = {
  title: "Contact · Lee Kang Geon",
};

export default function Page() {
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
          <div className="label-mono">— THE NEXT MOVE</div>
          <div className="label-mono">PAGE 07</div>
        </div>

        <div
          style={{
            maxWidth: "var(--content-narrow)",
            margin: "120px auto 0",
          }}
        >
          <div className="label-mono" style={{ marginBottom: "16px" }}>
            COMING SOON
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "var(--text-hero)",
              lineHeight: "var(--leading-tight)",
              letterSpacing: "var(--tracking-tight)",
              margin: 0,
            }}
          >
            Contact.
          </h1>

          <p
            className="editorial-body"
            style={{ marginTop: "24px", fontSize: "var(--text-large)" }}
          >
            협업 제안, 채용 문의, 프로젝트 관련 연락은 아래 이메일로 보내주세요.
            빠르게 답변드리겠습니다.
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-body)",
              marginTop: "16px",
              color: "var(--color-ink)",
            }}
          >
            ppdpp9988@gmail.com
          </p>
        </div>

        <div
          style={{
            maxWidth: "var(--content-max)",
            margin: "120px auto 0",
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
          <span>PAGE 07</span>
          <span>BEAT 1 · PLACEHOLDER</span>
        </div>
      </main>
    </>
  );
}
