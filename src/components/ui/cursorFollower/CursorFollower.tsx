import { useEffect, useRef } from "react";
import Styles from "./CursorFollower.module.css";

export const CursorFollower = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const handleMouseMove = (event: MouseEvent) => {
      cursor.style.transform = `
        translate3d(${event.clientX}px, ${event.clientY}px, 0)
        translate(-50%, -50%)
      `;

      cursor.style.opacity = "1";
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <div ref={cursorRef} className={Styles.cursorFollower} />;
};
