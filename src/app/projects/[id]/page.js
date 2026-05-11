"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import TopNav from "@/components/nav/TopNav";
import projectsData from "@/content/projects.json";

const GROWTH_ORDER = [
  "UI/UX Design",
  "Data & AI Assistant",
  "Front/Back Full-Stack Integration",
  "Android Architecture Lead",
];

function GrowthBar({ currentRole }) {
  const currentIdx = GROWTH_ORDER.indexOf(currentRole);
  return (
    <div style={{
      maxWidth: "var(--content-max)", margin: "0 auto",
      padding: "14px 64px", borderBottom: "var(--border-hair)",
      display: "flex", alignItems: "center", gap: "20px",
      overflowX: "auto",
    }}>
      <div className="label-mono" style={{ color: "var(--color-ash)", flexShrink: 0 }}>
        TRAJECTORY
      </div>
      <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
        {GROWTH_ORDER.map((role, i) => {
          const isActive = i === currentIdx;
          const isPast = i < currentIdx;
          return (
            <div key={role} style={{ display: "flex", alignItems: "center", flex: i < GROWTH_ORDER.length - 1 ? 1 : 0 }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "9px",
                letterSpacing: "0.07em", padding: "4px 10px", whiteSpace: "nowrap",
                color: isActive ? "var(--color-paper)" : isPast ? "var(--color-ink)" : "var(--color-ash)",
                background: isActive ? "var(--color-wry-red)" : "transparent",
                border: isActive ? "none" : isPast ? "1px solid rgba(26,24,20,0.18)" : "1px solid transparent",
                flexShrink: 0,
              }}>{role}</div>
              {i < GROWTH_ORDER.length - 1 && (
                <div style={{
                  flex: 1, height: "1px", minWidth: "16px",
                  background: isPast ? "rgba(26,24,20,0.12)" : "rgba(26,24,20,0.05)",
                }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [lightbox, setLightbox] = useState(null);
  const project = projectsData.projects.find((p) => p.id === id);

  if (!project) {
    return (
      <>
        <TopNav />
        <main style={{ padding: "120px 64px", textAlign: "center" }}>
          <div className="label-mono" style={{ color: "var(--color-ash)" }}>404 — PROJECT NOT FOUND</div>
        </main>
      </>
    );
  }

  const {
    number, title, subtitle, summary, narrative,
    headline, growth_role, role_details,
    trouble_problem, trouble_solution,
    role, tech, year, painting, apk, github, screenshots,
  } = project;

  const allProjects = projectsData.projects;
  const thisIdx = allProjects.findIndex((p) => p.id === id);
  const nextProject = allProjects[thisIdx + 1] || null;

  const shotMain  = screenshots?.[0] ?? null;
  const shotStory = [screenshots?.[1], screenshots?.[2]].filter(Boolean);
  const shotGrid  = screenshots?.slice(3) ?? [];

  // community = web (landscape) screenshots; others = mobile (portrait) screenshots
  const isWebProject = id === "community";

  function isPoster(src) {
    return src && src.includes("poster");
  }

  function isLogoShot(src) {
    return src && (src.includes("logo") || src.includes("icon"));
  }

  return (
    <>
      <TopNav />

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(15,13,10,0.96)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "zoom-out",
        }}>
          <img src={lightbox} alt="full view"
            style={{ maxWidth: "92vw", maxHeight: "92vh", objectFit: "contain" }} />
          <div style={{
            position: "absolute", top: "24px", right: "32px",
            fontFamily: "var(--font-mono)", fontSize: "10px",
            letterSpacing: "0.1em", color: "rgba(244,242,236,0.35)",
          }}>CLICK TO CLOSE</div>
        </div>
      )}

      <main style={{ background: "var(--color-paper)", minHeight: "calc(100vh - 60px)" }}>

        {/* ─── 01 HERO — 명화 ─── */}
        <div style={{
          position: "relative", width: "100%", height: "52vh",
          overflow: "hidden", background: painting.placeholder,
        }}>
          <img src={painting.image} alt={`${painting.title} by ${painting.artist}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 25%, rgba(15,13,10,0.88) 100%)",
          }} />
          <div style={{
            position: "absolute", top: "24px", right: "64px",
            fontFamily: "var(--font-display)", fontStyle: "italic",
            fontSize: "clamp(80px, 12vw, 160px)", lineHeight: 1,
            color: "rgba(244,242,236,0.07)", fontWeight: 400, userSelect: "none",
          }}>{number}</div>
          <div style={{ position: "absolute", bottom: "44px", left: "64px", right: "64px" }}>
            <div className="label-mono" style={{ color: "rgba(244,242,236,0.36)", marginBottom: "10px" }}>
              {painting.artist} · {painting.title}, {painting.year}
            </div>
            <h1 style={{
              fontFamily: "var(--font-display)", fontStyle: "italic",
              fontSize: "clamp(40px, 6.5vw, 84px)", lineHeight: 0.92,
              letterSpacing: "var(--tracking-tight)", color: "var(--color-paper)",
              margin: "0 0 10px", fontWeight: 400,
            }}>{title}</h1>
            <div style={{
              fontFamily: "var(--font-body)", fontStyle: "italic",
              fontSize: "16px", color: "rgba(244,242,236,0.52)",
            }}>{subtitle}</div>
          </div>
        </div>

        {/* ─── BREADCRUMB ─── */}
        <div style={{
          maxWidth: "var(--content-max)", margin: "0 auto",
          padding: "14px 64px", borderBottom: "var(--border-hair)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <Link href="/projects" style={{
            fontFamily: "var(--font-mono)", fontSize: "10px",
            letterSpacing: "var(--tracking-wider)", color: "var(--color-ash)",
            textDecoration: "none", transition: "color 150ms ease",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-ink)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-ash)"; }}
          >← PROJECTS</Link>
          <div className="label-mono" style={{ color: "var(--color-ash)" }}>{year}</div>
        </div>

        {growth_role && <GrowthBar currentRole={growth_role} />}

        {/* ─── 02 INTRO — headline + hero screenshot ─── */}
        <div style={{
          maxWidth: "var(--content-max)", margin: "0 auto",
          borderBottom: "var(--border-hair)",
          display: "grid",
          gridTemplateColumns: shotMain ? "1fr 1fr" : "1fr",
        }}>
          {/* Left: 프로젝트 소개 텍스트 */}
          <div style={{
            padding: "52px 64px",
            borderRight: shotMain ? "var(--border-hair)" : "none",
            display: "flex", flexDirection: "column", justifyContent: "center",
          }}>
            {growth_role && (
              <div style={{
                alignSelf: "flex-start",
                fontFamily: "var(--font-mono)", fontSize: "9px",
                letterSpacing: "0.1em", padding: "4px 10px",
                border: "1px solid var(--color-wry-red)", color: "var(--color-wry-red)",
                marginBottom: "22px",
              }}>{growth_role}</div>
            )}
            <h2 style={{
              fontFamily: "var(--font-display)", fontStyle: "italic",
              fontSize: "clamp(22px, 2.6vw, 40px)", lineHeight: 1.18,
              letterSpacing: "var(--tracking-tight)", color: "var(--color-ink)",
              margin: "0 0 22px", fontWeight: 400,
            }}>"{headline}"</h2>
            <p style={{
              fontFamily: "var(--font-body)", fontSize: "var(--text-body)",
              lineHeight: "var(--leading-relaxed)", color: "var(--color-ink)",
              margin: "0 0 22px",
            }}>{summary}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "22px" }}>
              {tech.map((t) => (
                <span key={t} style={{
                  fontFamily: "var(--font-mono)", fontSize: "9px",
                  letterSpacing: "0.05em", padding: "3px 8px",
                  background: "rgba(26,24,20,0.06)", color: "var(--color-ash)",
                }}>{t}</span>
              ))}
            </div>
            <div style={{
              fontFamily: "var(--font-body)", fontSize: "13px",
              color: "var(--color-ash)", lineHeight: 1.65,
              paddingTop: "18px", borderTop: "var(--border-hair)",
            }}>{role}</div>
          </div>

          {/* Right: 메인 스크린샷 */}
          {shotMain && (
            <div
              onClick={() => setLightbox(shotMain)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: isWebProject ? "0" : "40px 32px",
                background: isWebProject ? "rgba(26,24,20,0.04)" : "rgba(18,16,14,0.95)",
                overflow: "hidden", cursor: "zoom-in",
              }}
            >
              {isWebProject ? (
                <img src={shotMain} alt={`${title} screenshot`} style={{
                  width: "100%",
                  maxHeight: "420px",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                  transition: "transform 350ms ease",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                />
              ) : (
                <img src={shotMain} alt={`${title} screenshot`} style={{
                  height: "400px",
                  width: "auto",
                  borderRadius: "18px",
                  boxShadow: "0 28px 64px rgba(0,0,0,0.6), 0 6px 18px rgba(0,0,0,0.28)",
                  display: "block",
                  transition: "transform 350ms ease",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                />
              )}
            </div>
          )}
        </div>

        {/* ─── 03 STORY — narrative + supporting screenshots ─── */}
        <div style={{
          maxWidth: "var(--content-max)", margin: "0 auto",
          borderBottom: "var(--border-hair)",
          display: "grid",
          gridTemplateColumns: shotStory.length > 0 ? "3fr 2fr" : "1fr",
        }}>
          {/* Left: 내러티브 + 기여 + 명화 메타포 */}
          <div style={{
            padding: "60px 64px",
            borderRight: shotStory.length > 0 ? "var(--border-hair)" : "none",
          }}>
            {narrative && (
              <div style={{ marginBottom: "42px" }}>
                <div className="label-mono" style={{ color: "var(--color-wry-red)", marginBottom: "16px" }}>
                  OVERVIEW
                </div>
                <p style={{
                  fontFamily: "var(--font-body)", fontSize: "var(--text-large)",
                  lineHeight: "var(--leading-relaxed)", color: "var(--color-ink)", margin: 0,
                }}>{narrative}</p>
              </div>
            )}

            {role_details && role_details.length > 0 && (
              <div style={{ marginBottom: "42px" }}>
                <div className="label-mono" style={{ color: "var(--color-wry-red)", marginBottom: "18px" }}>
                  MY CONTRIBUTION
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {role_details.map((d, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "28px 1fr", alignItems: "start" }}>
                      <span style={{
                        fontFamily: "var(--font-mono)", fontSize: "9px",
                        color: "var(--color-wry-red)", paddingTop: "3px",
                      }}>0{i + 1}</span>
                      <span style={{
                        fontFamily: "var(--font-body)", fontSize: "var(--text-body)",
                        lineHeight: 1.65, color: "var(--color-ink)",
                      }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ borderLeft: "2px solid var(--color-wry-red)", paddingLeft: "20px" }}>
              <div style={{
                fontFamily: "var(--font-display)", fontStyle: "italic",
                fontSize: "19px", color: "var(--color-wry-red)", lineHeight: 1.45,
                marginBottom: "8px",
              }}>{painting.metaphor}</div>
              <div style={{
                fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-ash)",
              }}>{painting.artist} · {painting.title}, {painting.year}</div>
            </div>
          </div>

          {/* Right: 보조 스크린샷 2장 */}
          {shotStory.length > 0 && (
            <div style={{
              display: "flex", flexDirection: "column",
              background: isWebProject ? "rgba(26,24,20,0.03)" : "rgba(18,16,14,0.95)",
            }}>
              {shotStory.map((src, i) => (
                <div
                  key={i}
                  onClick={() => setLightbox(src)}
                  style={{
                    flex: 1, cursor: "zoom-in",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: isWebProject ? "0" : "28px 20px",
                    borderBottom: i === 0 && shotStory.length > 1
                      ? (isWebProject ? "1px solid rgba(26,24,20,0.08)" : "1px solid rgba(255,255,255,0.05)")
                      : "none",
                    minHeight: "220px",
                    overflow: "hidden",
                  }}
                >
                  {isWebProject ? (
                    <img src={src} alt={`detail ${i + 1}`} style={{
                      width: "100%",
                      height: "100%",
                      maxHeight: "260px",
                      objectFit: isLogoShot(src) ? "contain" : "cover",
                      objectPosition: "top",
                      display: "block",
                      background: isLogoShot(src) ? "var(--color-paper)" : "transparent",
                      transition: "transform 300ms ease",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                    />
                  ) : isPoster(src) ? (
                    <img src={src} alt="project poster" style={{
                      width: "100%",
                      maxHeight: "280px",
                      objectFit: "contain",
                      display: "block",
                      transition: "transform 300ms ease",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                    />
                  ) : (
                    <img src={src} alt={`detail ${i + 1}`} style={{
                      height: "260px",
                      width: "auto",
                      borderRadius: "16px",
                      boxShadow: "0 18px 44px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.22)",
                      display: "block",
                      transition: "transform 300ms ease",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ─── 04 TROUBLE SHOOTING ─── */}
        {trouble_problem && trouble_solution && (
          <div style={{ background: "var(--color-ink)", borderBottom: "var(--border-hair)" }}>
            <div style={{
              maxWidth: "var(--content-max)", margin: "0 auto",
              padding: "56px 64px",
            }}>
              <div className="label-mono" style={{ color: "var(--color-wry-red)", marginBottom: "36px" }}>
                TROUBLE SHOOTING
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 48px 1fr", alignItems: "stretch" }}>
                <div style={{ paddingRight: "32px" }}>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: "9px",
                    letterSpacing: "0.1em", color: "rgba(244,242,236,0.28)",
                    marginBottom: "14px",
                  }}>PROBLEM</div>
                  <p style={{
                    fontFamily: "var(--font-body)", fontSize: "15px",
                    lineHeight: 1.75, color: "rgba(244,242,236,0.78)", margin: 0,
                  }}>{trouble_problem}</p>
                </div>
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  borderLeft: "1px solid rgba(244,242,236,0.07)",
                  borderRight: "1px solid rgba(244,242,236,0.07)",
                }}>
                  <span style={{
                    fontFamily: "var(--font-display)", fontStyle: "italic",
                    fontSize: "28px", color: "rgba(192,57,43,0.5)",
                  }}>→</span>
                </div>
                <div style={{ paddingLeft: "32px" }}>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: "9px",
                    letterSpacing: "0.1em", color: "rgba(244,242,236,0.28)",
                    marginBottom: "14px",
                  }}>SOLUTION</div>
                  <p style={{
                    fontFamily: "var(--font-body)", fontSize: "15px",
                    lineHeight: 1.75, color: "rgba(244,242,236,0.78)", margin: 0,
                  }}>{trouble_solution}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── 05 GALLERY — 나머지 스크린샷 ─── */}
        {shotGrid.length > 0 && (
          <div style={{ borderBottom: "var(--border-hair)" }}>
            <div style={{
              maxWidth: "var(--content-max)", margin: "0 auto",
              padding: "40px 64px 52px",
            }}>
              <div className="label-mono" style={{ color: "var(--color-ash)", marginBottom: "24px" }}>
                GALLERY
              </div>
              {isWebProject ? (
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "10px",
                }}>
                  {shotGrid.map((src, i) => (
                    <div key={i} onClick={() => setLightbox(src)} style={{
                      overflow: "hidden", borderRadius: "3px", cursor: "zoom-in",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                    }}>
                      <img src={src} alt={`gallery ${i}`} style={{
                        width: "100%",
                        height: isLogoShot(src) ? "120px" : "210px",
                        objectFit: isLogoShot(src) ? "contain" : "cover",
                        objectPosition: "top",
                        display: "block",
                        background: isLogoShot(src) ? "var(--color-paper)" : "transparent",
                        transition: "transform 300ms ease",
                      }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  display: "flex", flexWrap: "wrap",
                  gap: "20px", justifyContent: "center",
                  background: "rgba(18,16,14,0.94)",
                  borderRadius: "4px",
                  padding: "32px 24px",
                }}>
                  {shotGrid.map((src, i) => (
                    <div key={i} onClick={() => setLightbox(src)} style={{ cursor: "zoom-in" }}>
                      <img src={src} alt={`gallery ${i}`} style={{
                        height: "300px",
                        width: "auto",
                        borderRadius: "16px",
                        boxShadow: "0 18px 40px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.25)",
                        display: "block",
                        transition: "transform 300ms ease",
                      }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── 06 LINKS ─── */}
        {(github || apk) && (
          <div style={{ borderBottom: "var(--border-hair)" }}>
            <div style={{
              maxWidth: "var(--content-max)", margin: "0 auto",
              padding: "32px 64px",
              display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center",
            }}>
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    fontFamily: "var(--font-mono)", fontSize: "10px",
                    letterSpacing: "var(--tracking-wider)", color: "var(--color-ink)",
                    textDecoration: "none", padding: "12px 24px",
                    border: "var(--border-bold)", transition: "background 200ms, color 200ms",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-ink)"; e.currentTarget.style.color = "var(--color-paper)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--color-ink)"; }}
                >↗ VIEW ON GITHUB</a>
              )}
              {apk && (
                <a href={apk} download
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    fontFamily: "var(--font-mono)", fontSize: "10px",
                    letterSpacing: "var(--tracking-wider)", color: "var(--color-ink)",
                    textDecoration: "none", padding: "12px 24px",
                    border: "var(--border-bold)", transition: "background 200ms, color 200ms",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-ink)"; e.currentTarget.style.color = "var(--color-paper)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--color-ink)"; }}
                >↓ APK 다운로드 · Android</a>
              )}
            </div>
          </div>
        )}

        {/* ─── NEXT PROJECT ─── */}
        {nextProject && (
          <Link href={`/projects/${nextProject.id}`} style={{ display: "block", textDecoration: "none" }}>
            <div
              style={{ borderBottom: "var(--border-hair)", transition: "background 200ms ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-ink)";
                e.currentTarget.querySelectorAll("[data-nt]").forEach((el) => {
                  el.style.color = el.dataset.nt === "sub" ? "rgba(244,242,236,0.35)" : "var(--color-paper)";
                });
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.querySelectorAll("[data-nt]").forEach((el) => {
                  el.style.color = el.dataset.nt === "sub" ? "var(--color-ash)" : "var(--color-ink)";
                });
              }}
            >
              <div style={{
                maxWidth: "var(--content-max)", margin: "0 auto",
                padding: "46px 64px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div>
                  <div data-nt="sub" style={{
                    fontFamily: "var(--font-mono)", fontSize: "9px",
                    letterSpacing: "0.1em", color: "var(--color-ash)",
                    marginBottom: "8px", transition: "color 200ms ease",
                  }}>NEXT PROJECT</div>
                  <div data-nt="title" style={{
                    fontFamily: "var(--font-display)", fontStyle: "italic",
                    fontSize: "clamp(28px, 3.5vw, 48px)",
                    color: "var(--color-ink)", lineHeight: 1, transition: "color 200ms ease",
                  }}>{nextProject.title}</div>
                  <div data-nt="sub" style={{
                    fontFamily: "var(--font-body)", fontStyle: "italic",
                    fontSize: "14px", color: "var(--color-ash)", marginTop: "6px",
                    transition: "color 200ms ease",
                  }}>{nextProject.subtitle}</div>
                </div>
                <div data-nt="title" style={{
                  fontFamily: "var(--font-display)", fontStyle: "italic",
                  fontSize: "60px", color: "var(--color-ink)",
                  transition: "color 200ms ease", lineHeight: 1,
                }}>→</div>
              </div>
            </div>
          </Link>
        )}

        {/* FOOTER */}
        <div style={{
          maxWidth: "var(--content-max)", margin: "0 auto",
          padding: "18px 64px", borderTop: nextProject ? "none" : "var(--border-hair)",
          display: "flex", justifyContent: "space-between",
        }}>
          <span className="label-mono">{number} / 04</span>
          <Link href="/projects" style={{
            fontFamily: "var(--font-mono)", fontSize: "10px",
            letterSpacing: "var(--tracking-wider)", color: "var(--color-ash)",
            textDecoration: "none", transition: "color 150ms ease",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-ink)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-ash)"; }}
          >ALL PROJECTS →</Link>
        </div>

      </main>
    </>
  );
}
