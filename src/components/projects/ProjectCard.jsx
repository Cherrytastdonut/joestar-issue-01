"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProjectCard({ project, index, isRecovery = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reducedMotion = useReducedMotion();
  const [isHover, setIsHover] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const router = useRouter();

  if (isRecovery) {
    return <RecoveryCard project={project} index={index} />;
  }

  const { id, number, title, subtitle, summary, tech, year, painting, apk } = project;
  const showImage = Boolean(painting.image) && !imgFailed;

  return (
    <motion.article
      ref={ref}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onClick={() => router.push(`/projects/${id}`)}
      style={{
        position: "relative",
        cursor: "pointer",
        overflow: "hidden",
        background: "var(--color-canvas)",
        border: "var(--border-thin)",
      }}
    >
      {/* 명화 영역 */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4 / 3",
          overflow: "hidden",
          background: "var(--color-paper)",
        }}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={inView ? { y: "0%" } : { y: "100%" }}
          transition={{
            duration: 1.0,
            delay: 0.2 + index * 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: "absolute",
            inset: 0,
            background: painting.placeholder,
          }}
        >
          <motion.div
            animate={{
              scale: isHover ? 1.08 : 1,
              filter: isHover
                ? "brightness(0.7) contrast(1.1)"
                : "brightness(1) contrast(1)",
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              background: painting.placeholder,
            }}
          >
            {showImage && (
              <img
                src={painting.image}
                alt={`${painting.title} by ${painting.artist}`}
                onError={() => setImgFailed(true)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "var(--tracking-wider)",
              color: "rgba(255, 255, 255, 0.85)",
              textShadow: "0 1px 4px rgba(0, 0, 0, 0.4)",
              zIndex: 2,
            }}
          >
            {painting.artist} · {painting.year}
          </motion.div>

          <motion.div
            animate={{
              opacity: isHover ? 1 : 0,
              y: isHover ? 0 : 12,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              bottom: "30px",
              left: "12px",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "20px",
              color: "rgba(255, 255, 255, 0.95)",
              maxWidth: "240px",
              lineHeight: "1.2",
              textShadow: "0 1px 8px rgba(0, 0, 0, 0.5)",
              zIndex: 2,
            }}
          >
            {painting.title}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.8, delay: 0.6 + index * 0.15 }}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "56px",
            lineHeight: "1",
            color: "rgba(255, 255, 255, 0.95)",
            fontWeight: 400,
            zIndex: 2,
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
          }}
        >
          {number}
        </motion.div>
      </div>

      {/* 프로젝트 정보 */}
      <div style={{ padding: "24px 24px 28px", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.7 + index * 0.15 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "12px",
            paddingBottom: "8px",
            borderBottom: "var(--border-hair)",
          }}
        >
          <div className="label-mono" style={{ color: "var(--color-ash)" }}>{year}</div>
          <div className="label-mono" style={{ color: "var(--color-ash)", fontSize: "9px" }}>
            {tech.slice(0, 2).join(" · ")}
          </div>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, delay: 0.8 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "32px",
            lineHeight: "1.1",
            color: "var(--color-ink)",
            margin: 0,
            fontWeight: 400,
          }}
        >
          {title}
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.9 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-body)",
            fontStyle: "italic",
            fontSize: "14px",
            color: "var(--color-ash)",
            marginTop: "4px",
            marginBottom: "16px",
          }}
        >
          {subtitle}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 1.0 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            lineHeight: "1.6",
            color: "var(--color-ink)",
            margin: 0,
          }}
        >
          {summary}
        </motion.p>

        {apk && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 1.1 + index * 0.15 }}
            style={{ marginTop: "16px" }}
          >
            <a
              href={apk}
              download
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "var(--tracking-wider)",
                color: "var(--color-ink)",
                textDecoration: "none",
                padding: "6px 12px",
                border: "var(--border-thin)",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-ink)";
                e.currentTarget.style.color = "var(--color-paper)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-ink)";
              }}
            >
              {"↓"} APK 다운로드 · Android
            </a>
          </motion.div>
        )}

        <motion.div
          animate={{
            opacity: isHover ? 1 : 0,
            height: isHover ? "auto" : 0,
            marginTop: isHover ? "16px" : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: "hidden" }}
        >
          <div
            style={{
              padding: "12px 0 0",
              borderTop: "var(--border-hair)",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "14px",
              color: "var(--color-wry-red)",
              lineHeight: "1.4",
            }}
          >
            {"↪"} {painting.metaphor}
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: isHover ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute",
            bottom: "16px",
            right: "24px",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "var(--tracking-wider)",
            color: "var(--color-wry-red)",
          }}
        >
          VIEW {"→"}
        </motion.div>
      </div>
    </motion.article>
  );
}

/* ========== Recovery 카드 (5번째) ========== */
function RecoveryCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const router = useRouter();

  return (
    <motion.article
      ref={ref}
      onClick={() => router.push("/manifesto")}
      style={{
        position: "relative",
        background: project.background,
        border: "var(--border-thin)",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={inView ? { y: "0%" } : { y: "100%" }}
        transition={{
          duration: 1.0,
          delay: 0.2 + index * 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          position: "absolute",
          inset: 0,
          background: project.background,
        }}
      />

      <div
        style={{
          position: "relative",
          padding: "32px 24px",
          aspectRatio: "4 / 3",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.8, delay: 0.6 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "120px",
            lineHeight: "1",
            color: "var(--color-ink)",
            fontWeight: 400,
            alignSelf: "flex-end",
          }}
        >
          {project.number}
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.8 + index * 0.15 }}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "28px",
              lineHeight: "1.2",
              color: "var(--color-ink)",
              marginBottom: "16px",
            }}
          >
            {project.title}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.0 + index * 0.15 }}
            className="label-mono"
            style={{ color: "var(--color-ink)" }}
          >
            {project.subtitle}
          </motion.div>
        </div>
      </div>

      <div
        style={{
          padding: "24px",
          borderTop: "var(--border-thin)",
          background: "var(--color-canvas)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 1.2 + index * 0.15 }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "16px",
            color: "var(--color-ink)",
          }}
        >
          {project.linkLabel}
        </motion.div>
      </div>
    </motion.article>
  );
}
