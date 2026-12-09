import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { shouldResetScroll } from "../utils/shouldResetScroll";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    const shouldScroll = shouldResetScroll(
      previousPath.current,
      pathname,
      navigationType,
      hash,
    );

    previousPath.current = pathname;

    if (!shouldScroll) {
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash, navigationType]);

  return null;
}

export default ScrollToTop;