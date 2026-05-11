"use client";

/* =========================================================
   RevealText · 재사용 가능한 마스크 슬라이드 텍스트
   ----------------------------------------------------------
   · zajno 톤: 텍스트가 아래에서 위로 슬라이드 인 (마스크)
   · 단어 또는 글자 단위로 시차 등장
   · IntersectionObserver 로 뷰포트 진입 시 자동 발동
   ========================================================= */

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function RevealText({
  children,
  as = "div",
  delay = 0,
  duration = 0.8,
  splitBy = "word", // "word" | "char" | "none"
  stagger = 0.04,
  style = {},
  className = "",
  ...props
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    const Component = as;
    return (
      <Component ref={ref} style={style} className={className} {...props}>
        {children}
      </Component>
    );
  }

  // 텍스트 분할
  let segments = [];
  if (typeof children === "string") {
    if (splitBy === "word") {
      segments = children.split(/(\s+)/);
    } else if (splitBy === "char") {
      segments = children.split("");
    } else {
      segments = [children];
    }
  } else {
    // children 이 문자열이 아니면 그대로
    segments = [children];
  }

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      style={{
        ...style,
        display: "inline-block",
        overflow: "hidden",
      }}
      className={className}
      {...props}
    >
      {segments.map((seg, i) => {
        // 공백은 그냥 렌더 (애니메이션 없음)
        if (typeof seg === "string" && /^\s+$/.test(seg)) {
          return <span key={i} style={{ whiteSpace: "pre" }}>{seg}</span>;
        }

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "top",
            }}
          >
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                display: "inline-block",
              }}
            >
              {seg}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}