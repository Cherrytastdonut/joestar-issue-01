"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import TopNav from "@/components/nav/TopNav";

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ── 목차 ────────────────────────────────────────────────── */

const TOC_ITEMS = [
  { label: "01  PROFILE",    id: "section-profile" },
  { label: "02  ACTIVITIES", id: "section-activities" },
  { label: "03  SKILLS",     id: "section-skills" },
  { label: "04  CAREER",     id: "section-career" },
];

function TableOfContents() {
  const scrollTo = (id) => {
    if (id === "section-profile") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: "60px",
        zIndex: 9,
        background: "var(--color-paper)",
        borderTop: "var(--border-hair)",
        borderBottom: "var(--border-hair)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--content-max)",
          margin: "0 auto",
          padding: "0 64px",
          display: "flex",
        }}
      >
        {TOC_ITEMS.map((item, i) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="label-mono"
            style={{
              padding: "14px 28px",
              background: "none",
              border: "none",
              borderLeft: i === 0 ? "var(--border-hair)" : "none",
              borderRight: "var(--border-hair)",
              cursor: "pointer",
              color: "var(--color-ink)",
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-wry-red)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-ink)"; }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

/* ── 데이터 ────────────────────────────────────────────── */

const AWARDS = [
  {
    label: "수상",
    items: [
      { title: "해커톤 준우승", org: "공학도서관S", detail: "주제: 더 간편해진 키오스크" },
      { title: "포트폴리오 경진대회 3등", org: "교내", detail: "세명컴퓨터고등학교" },
    ],
  },
  {
    label: "자격증",
    items: [
      { title: "AICE Basic", org: "KT·한국경제신문", detail: "취득" },
      { title: "정보처리기능사 필기", org: "한국산업인력공단", detail: "합격" },
      { title: "정보처리기능사 실기", org: "한국산업인력공단", detail: "시험 예정 — 2026. 05" },
      { title: "파워포인트·한글 자격증", org: "대한상공회의소", detail: "취득" },
    ],
  },
  {
    label: "교내 활동",
    items: [
      { title: "축제 위원회 위원장", org: "세명컴퓨터고등학교", detail: "고3" },
      { title: "체육부장", org: "세명컴퓨터고등학교", detail: "고3" },
      { title: "창업 아이디어 경진대회", org: "외부", detail: "참가" },
      { title: "지니어스 경진대회", org: "외부", detail: "참가" },
    ],
  },
  {
    label: "방과후·특강",
    items: [
      { title: "Android 앱 개발 방과후", org: "교내", detail: "참여" },
      { title: "AWS 방과후", org: "교내", detail: "참여" },
      { title: "취업·진로 특강", org: "교내", detail: "이수" },
      { title: "수업 유연화 주간 — 환경과 AI 융합", org: "교내", detail: "참여" },
    ],
  },
];

const SKILLS = [
  { category: "Languages",  items: ["Python", "JavaScript", "TypeScript", "Java"] },
  { category: "Mobile",     items: ["Kotlin", "Android", "Flutter"] },
  { category: "Backend",    items: ["Node.js", "Java Spring", "Flask", "Express"] },
  { category: "Database",   items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { category: "Cloud",      items: ["AWS EC2", "AWS S3", "AWS Lambda"] },
  { category: "Frontend",   items: ["React", "Next.js", "HTML·CSS"] },
];

const CAREER_TARGETS = {
  roles: [
    { text: "아키텍처 기반 백엔드 개발자", tag: "주요 목표" },
    { text: "코틀린 기반 Android 앱 개발자", tag: "주요 목표" },
    { text: "취업 후 창업 — 중소기업 창업", tag: "장기 비전" },
  ],
  companies: ["네이버", "LG", "삼성"],
};

/* ── 컴포넌트 ──────────────────────────────────────────── */

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ flexShrink: 0, paddingRight: "12px" }}>
      {/* relative container — gives positioning context for the frame only (no label inside) */}
      <div style={{ position: "relative" }}>
        {/* shadow frame — exact same size as photo, offset bottom-right */}
        <div
          style={{
            position: "absolute",
            top: "-7px",
            left: "4px",
            width: "202px",
            height: "269px",
            border: "var(--border-hair)",
            pointerEvents: "none",
          }}
        />
        {/* photo — stacks above frame via zIndex */}
        <div
          style={{
            width: "191px",
            height: "255px",
            marginLeft: "9px",
            background: "var(--color-ash)",
            overflow: "hidden",
            position: "relative",
            zIndex: 1,
          }}
        >
          {!failed ? (
            <img
              src="/face.png"
              alt="이강건"
              onError={() => setFailed(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "40px",
                color: "var(--color-paper)",
              }}
            >
              LKG
            </div>
          )}
        </div>
      </div>
      {/* label — outside relative container so frame bottom doesn't bleed into it */}
      <div
        className="label-mono"
        style={{ marginTop: "13px", color: "var(--color-ash)", textAlign: "center" }}
      >
        이강건 {"·"} 2026
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <TopNav />

      <main style={{ minHeight: "calc(100vh - 60px)", background: "var(--color-paper)" }}>

        {/* ── 1. HERO ──────────────────────────────────── */}
        <section
          id="section-profile"
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            padding: "48px 64px 96px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* "02" watermark — moved to left so photo doesn't cover it */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-10px",
              left: "-30px",
              fontSize: "clamp(160px, 20vw, 320px)",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              color: "var(--color-ink)",
              opacity: 0.04,
              lineHeight: 1,
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            02
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              paddingBottom: "12px",
              borderBottom: "var(--border-hair)",
              marginBottom: "72px",
            }}
          >
            <div className="label-mono">
              <span style={{ color: "var(--color-wry-red)" }}>ABOUT</span>
              <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
              <span style={{ color: "var(--color-ash)" }}>02 {"—"} PROFILE</span>
            </div>
            <div className="label-mono" style={{ color: "var(--color-ash)" }}>PAGE 02</div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "80px",
            }}
          >
            {/* 좌: 이름 + 소개 */}
            <Reveal>
              <div style={{ flex: 1 }}>
                <div className="label-mono" style={{ marginBottom: "16px", color: "var(--color-ash)" }}>
                  세명컴퓨터고등학교 {"·"} 인공지능소프트웨어과 {"·"} 3학년
                </div>
                <h1
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "clamp(56px, 8vw, 120px)",
                    lineHeight: 0.92,
                    letterSpacing: "var(--tracking-tight)",
                    color: "var(--color-ink)",
                    margin: "0 0 36px",
                  }}
                >
                  이강건
                </h1>

                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-large)",
                    lineHeight: "var(--leading-relaxed)",
                    color: "var(--color-ink)",
                    whiteSpace: "nowrap",
                    marginBottom: "40px",
                  }}
                >
                  개발자로 성장하며 직접 기획하고 만든 결과물을 담은 포트폴리오입니다.
                </p>

                <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
                  {[
                    { label: "EMAIL", value: "ppdpp9988@gmail.com" },
                    { label: "GITHUB", value: "Cherrytastdonut" },
                    { label: "LOCATION", value: "Seoul, Korea" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="label-mono" style={{ marginBottom: "4px" }}>{item.label}</div>
                      <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-body)", color: "var(--color-ink)" }}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 우: 증명사진 */}
            <Reveal delay={0.18}>
              <ProfilePhoto />
            </Reveal>
          </div>
        </section>

        {/* ── 목차 (sticky) ────────────────────────────── */}
        <TableOfContents />

        {/* ── 2. 활동 & 수상 ────────────────────────────── */}
        <section id="section-activities" style={{ background: "var(--color-canvas)", padding: "96px 64px" }}>
          <div style={{ maxWidth: "var(--content-max)", margin: "0 auto" }}>
            <Reveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: "var(--border-hair)",
                  marginBottom: "64px",
                }}
              >
                <div className="label-mono">
                  <span style={{ color: "var(--color-wry-red)" }}>ACTIVITIES</span>
                  <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
                  <span style={{ color: "var(--color-ash)" }}>수상 {"·"} 자격증 {"·"} 활동</span>
                </div>
              </div>
            </Reveal>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px" }}>
              {AWARDS.map((group, gi) => (
                <Reveal key={group.label} delay={gi * 0.08}>
                  <div>
                    <div
                      className="label-mono"
                      style={{ color: "var(--color-wry-red)", marginBottom: "20px" }}
                    >
                      {group.label}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                      {group.items.map((item, ii) => (
                        <div
                          key={ii}
                          style={{
                            padding: "16px 0",
                            borderBottom: "var(--border-hair)",
                            display: "grid",
                            gridTemplateColumns: "1fr auto",
                            gap: "16px",
                            alignItems: "baseline",
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "var(--text-body)",
                                fontWeight: 500,
                                color: "var(--color-ink)",
                                marginBottom: "2px",
                              }}
                            >
                              {item.title}
                            </div>
                            <div className="label-mono" style={{ color: "var(--color-ash)" }}>
                              {item.org}
                            </div>
                          </div>
                          <div
                            className="label-mono"
                            style={{ color: "var(--color-ash)", whiteSpace: "nowrap" }}
                          >
                            {item.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. 기술 스택 ──────────────────────────────── */}
        <section
          id="section-skills"
          style={{ maxWidth: "var(--content-max)", margin: "0 auto", padding: "96px 64px" }}
        >
          <Reveal>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingBottom: "12px",
                borderBottom: "var(--border-hair)",
                marginBottom: "64px",
              }}
            >
              <div className="label-mono">
                <span style={{ color: "var(--color-wry-red)" }}>SKILLS</span>
                <span style={{ margin: "0 8px", color: "var(--color-ash)" }}>/</span>
                <span style={{ color: "var(--color-ash)" }}>기술 스택</span>
              </div>
              <div className="label-mono" style={{ color: "var(--color-ash)" }}>AS OF 2026</div>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px 64px" }}>
            {SKILLS.map((group, i) => (
              <Reveal key={group.category} delay={i * 0.07}>
                <div>
                  <div
                    className="label-mono"
                    style={{ color: "var(--color-wry-red)", marginBottom: "16px" }}
                  >
                    {group.category}
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      margin: 0,
                      padding: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "var(--text-body)",
                          color: "var(--color-ink)",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            background: "var(--color-ash)",
                            flexShrink: 0,
                            display: "inline-block",
                          }}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── 4. 진로 목표 ──────────────────────────────── */}
        <section id="section-career" style={{ background: "var(--color-ink)", padding: "96px 64px" }}>
          <div style={{ maxWidth: "var(--content-max)", margin: "0 auto" }}>
            <Reveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: "0.5px solid rgba(244,242,236,0.2)",
                  marginBottom: "64px",
                }}
              >
                <div className="label-mono" style={{ color: "rgba(244,242,236,0.5)" }}>
                  <span style={{ color: "var(--color-gold)" }}>CAREER GOAL</span>
                  <span style={{ margin: "0 8px" }}>/</span>
                  <span>목표 직무 {"·"} 기업</span>
                </div>
              </div>
            </Reveal>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px" }}>
              <Reveal>
                <div>
                  <div
                    className="label-mono"
                    style={{ color: "var(--color-gold)", marginBottom: "24px" }}
                  >
                    목표 직무
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {CAREER_TARGETS.roles.map((role, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "20px 24px",
                          border: role.tag === "주요 목표"
                            ? "1px solid var(--color-gold)"
                            : "0.5px solid rgba(244,242,236,0.25)",
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                        }}
                      >
                        <span
                          className="label-mono"
                          style={{
                            color: role.tag === "주요 목표" ? "var(--color-gold)" : "rgba(244,242,236,0.4)",
                            flexShrink: 0,
                            minWidth: "56px",
                          }}
                        >
                          {role.tag}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "var(--text-body)",
                            color: role.tag === "주요 목표" ? "var(--color-paper)" : "rgba(244,242,236,0.6)",
                          }}
                        >
                          {role.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div
                    className="label-mono"
                    style={{ color: "var(--color-gold)", marginBottom: "24px" }}
                  >
                    목표 기업
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {CAREER_TARGETS.companies.map((company, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "20px 24px",
                          border: "0.5px solid rgba(244,242,236,0.15)",
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                        }}
                      >
                        <span className="label-mono" style={{ color: "rgba(244,242,236,0.3)", flexShrink: 0 }}>
                          0{i + 1}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-display)",
                            fontStyle: "italic",
                            fontSize: "var(--text-h3)",
                            color: "var(--color-paper)",
                          }}
                        >
                          {company}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── 5. 프로젝트 CTA ───────────────────────────── */}
        <section style={{ background: "var(--color-gold)", padding: "80px 64px" }}>
          <div
            style={{
              maxWidth: "var(--content-max)",
              margin: "0 auto",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "48px",
            }}
          >
            <Reveal>
              <div>
                <div className="label-mono" style={{ marginBottom: "16px" }}>
                  PROJECTS
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "clamp(36px, 5vw, 72px)",
                    lineHeight: 0.95,
                    color: "var(--color-ink)",
                    margin: 0,
                  }}
                >
                  직접 만든<br />
                  프로젝트를 확인하세요
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/projects"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "var(--tracking-wider)",
                  color: "var(--color-ink)",
                  textDecoration: "none",
                  border: "var(--border-bold)",
                  padding: "20px 40px",
                  display: "inline-block",
                  whiteSpace: "nowrap",
                  transition: "background 200ms ease, color 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-ink)";
                  e.currentTarget.style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--color-ink)";
                }}
              >
                VIEW PROJECTS {"→"}
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── 푸터 ──────────────────────────────────────── */}
        <div
          style={{
            maxWidth: "var(--content-max)",
            margin: "0 auto",
            padding: "20px 64px",
            display: "flex",
            justifyContent: "space-between",
            borderTop: "var(--border-hair)",
          }}
        >
          <span className="label-mono">PAGE 02</span>
          <span className="label-mono">BEAT 7b v3 {"·"} ABOUT</span>
        </div>

      </main>
    </>
  );
}
