
const SCROLL_KEY = "pixelista:reload-scroll";

type SavedScroll = {
  url: string;
  key: string;
  y: number;
};

function getHistoryKey(): string {
  return window.history.state?.key ?? "default";
}

export function saveReloadScroll(): void {
  try {
    const saved: SavedScroll = {
      url: window.location.href,
      key: getHistoryKey(),
      y: window.scrollY,
    };

    sessionStorage.setItem(
      SCROLL_KEY,
      JSON.stringify(saved),
    );
  } catch {
    // Storage may be unavailable.
  }
}

export function readReloadScroll(): number | null {
  try {
    const navigation = performance.getEntriesByType(
      "navigation",
    )[0] as PerformanceNavigationTiming | undefined;

    if (navigation?.type !== "reload") return null;

    const raw = sessionStorage.getItem(SCROLL_KEY);
    if (!raw) return null;

    const saved = JSON.parse(raw) as SavedScroll;

    if (
      !saved ||
      saved.url !== window.location.href ||
      saved.key !== getHistoryKey() ||
      typeof saved.y !== "number" ||
      !Number.isFinite(saved.y) ||
      saved.y < 0
    ) {
      return null;
    }

    return saved.y;
  } catch {
    return null;
  }
}
