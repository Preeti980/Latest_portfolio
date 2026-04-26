"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0,
      mouseY = 0;
    let outlineX = 0,
      outlineY = 0;
    let animId: number;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mouseX + "px";
        dotRef.current.style.top = mouseY + "px";
      }
    };

    const animate = () => {
      outlineX += (mouseX - outlineX) * 0.12;
      outlineY += (mouseY - outlineY) * 0.12;
      if (outlineRef.current) {
        outlineRef.current.style.left = outlineX + "px";
        outlineRef.current.style.top = outlineY + "px";
      }
      animId = requestAnimationFrame(animate);
    };

    const handleEnter = () => {
      if (outlineRef.current) {
        outlineRef.current.style.transform = "translate(-50%, -50%) scale(1.6)";
        outlineRef.current.style.borderColor = "#64ffda";
      }
    };
    const handleLeave = () => {
      if (outlineRef.current) {
        outlineRef.current.style.transform = "translate(-50%, -50%) scale(1)";
        outlineRef.current.style.borderColor = "#64ffda60";
      }
    };

    document.addEventListener("mousemove", move);
    const interactives = document.querySelectorAll(
      "a, button, [data-hover]"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    animId = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener("mousemove", move);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={outlineRef} className="cursor-outline hidden md:block" />
    </>
  );
}
