
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { readReloadScroll, saveReloadScroll } from "../utils/reloadScroll";

function ReloadScrollRestoration() {
  const { key } = useLocation();
  const [initialKey] = useState(key);
  const [savedY] = useState(readReloadScroll);
  const finishedRef = useRef(false);

  useEffect(() => {
    window.addEventListener("pagehide", saveReloadScroll);

    return () => {
      window.removeEventListener("pagehide", saveReloadScroll);
    };
  }, []);

  useEffect(() => {
    if (key !== initialKey) finishedRef.current = true;
    if (finishedRef.current || savedY === null) return;

    let frame = 0;
    let timeout: number | undefined;

    function armFallback() {
      if (timeout === undefined) {
        timeout = window.setTimeout(() => restore(true), 1500);
      }
    }

    function cancel() {
      // Ignore user input while the lazy route has not mounted yet.
      if (!document.querySelector(".app__content main")) return;

      finishedRef.current = true;
      cleanup();
    }

    function restore(force = false) {
      if (finishedRef.current || savedY === null) return;

      const main = document.querySelector(".app__content main");
      if (!main || document.readyState !== "complete") {
        armFallback();
        return;
      }

      const maxY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      if (maxY + 2 >= savedY || force) {
        window.scrollTo({
          top: Math.min(savedY, maxY),
          behavior: "instant",
        });
        finishedRef.current = true;
        cleanup();
      } else {
        armFallback();
      }
    }

    function scheduleRestore() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => restore());
    }

    const observer = new ResizeObserver(scheduleRestore);

    function cleanup() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("load", scheduleRestore);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", cancel);
    }

    observer.observe(document.documentElement);
    window.addEventListener("load", scheduleRestore);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("keydown", cancel);

    scheduleRestore();

    return cleanup;
  }, [key, initialKey, savedY]);

  return null;
}

export default ReloadScrollRestoration;
