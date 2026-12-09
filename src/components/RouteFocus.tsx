import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { shouldResetScroll } from "../utils/shouldResetScroll";

type RouteFocusProps = {
  previousPathRef: RefObject<string>;
};

function RouteFocus({ previousPathRef }: RouteFocusProps) {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const shouldFocus = shouldResetScroll(
      previousPathRef.current,
      pathname,
      navigationType,
      hash,
    );

    previousPathRef.current = pathname;

    if (!shouldFocus) return;

    const main = document.querySelector<HTMLElement>(
      ".app__content main",
    );

    if (!main) return;

    main.setAttribute("tabindex", "-1");
    main.focus({ preventScroll: true });
  }, [pathname, hash, navigationType, previousPathRef]);

  return null;
}

export default RouteFocus;
