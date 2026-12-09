export function shouldResetScroll(
  previousPath: string,
  currentPath: string,
  navigationType: "POP" | "PUSH" | "REPLACE",
  hash: string,
): boolean {
  return (
    previousPath !== currentPath &&
    navigationType !== "POP" &&
    !hash
  );
}