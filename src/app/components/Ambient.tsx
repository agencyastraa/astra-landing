"use client";

import { useEffect, useRef } from "react";

/* Fondo vivo: resplandor rosa que cambia según la sección,
   partículas suaves con parpadeo, revelado de elementos al entrar en pantalla
   y barra de progreso de lectura. */
export default function Ambient() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Sección activa → variables del resplandor
    const actIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) root.dataset.act = (e.target as HTMLElement).dataset.act || "hero";
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("[data-act]").forEach((el) => el !== root && actIO.observe(el));

    // Revelado
    const revIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revIO.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revIO.observe(el));
    root.classList.add("js");

    // Progreso
    const onScroll = () => {
      const h = document.body.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(h > 0 ? window.scrollY / h : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Foco de luz y leve inclinación en las tarjetas, siguiendo el puntero
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lit: HTMLElement | null = null;
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.(".card, .glance-card, .glass") as HTMLElement | null;
      if (lit && lit !== card) {
        lit.style.removeProperty("--tx");
        lit.style.removeProperty("--ty");
      }
      lit = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--px", `${x * 100}%`);
      card.style.setProperty("--py", `${y * 100}%`);
      card.style.setProperty("--tx", String((x - 0.5) * 5));
      card.style.setProperty("--ty", String((0.5 - y) * 5));
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // Estrellas
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let stars: { x: number; y: number; r: number; p: number; s: number; tone: number }[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((window.innerWidth * window.innerHeight) / 11000);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.3,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.015 + 0.004,
        tone: Math.random(),
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    let scrollY = window.scrollY;
    const draw = () => {
      const dy = (window.scrollY - scrollY) * 0.08;
      scrollY = window.scrollY;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const st of stars) {
        st.p += st.s;
        st.y -= dy * st.r;
        if (st.y < 0) st.y += window.innerHeight;
        if (st.y > window.innerHeight) st.y -= window.innerHeight;
        const a = 0.25 + Math.sin(st.p) * 0.25 + 0.2;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = st.tone < 0.3 ? `rgba(243,185,203,${a})` : st.tone < 0.42 ? `rgba(217,165,122,${a * 0.9})` : `rgba(255,246,243,${a * 0.7})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    if (!reduce) draw();

    return () => {
      actIO.disconnect();
      revIO.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden>
      <div className="ambient-glow" />
      <div className="ambient-grid" />
      <canvas ref={canvas} className="ambient-stars" />
      <div className="ambient-orbit" />
    </div>
  );
}
