import type { KeyboardEvent, MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolvePath, useLocation, useNavigate } from "react-router-dom";
import { shouldResetScroll } from "../utils/shouldResetScroll";
import { searchCommands } from "../utils/commandItems";
import "./CommandPalette.css";

function CommandPalette() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const results = searchCommands(query);

  function getCommandTitle(item: (typeof results)[number]) {
    if (item.id === "page-projects") {
      return t("header.projects");
    }

    if (item.id === "page-team") {
      return t("header.team");
    }

    if (item.id.startsWith("project-")) {
      const projectId = item.id.replace("project-", "");

      return t(`projects.items.${projectId}.title`, {
        defaultValue: item.title,
      });
    }

    if (item.id.startsWith("member-")) {
      const memberSlug = item.id.replace("member-", "");

      return t(`members.${memberSlug}.name`, {
        defaultValue: item.title,
      });
    }

    return item.title;
  }

  function getCommandCategory(item: (typeof results)[number]) {
    if (item.category === "صفحه") {
      return t("commandPalette.categories.page");
    }

    if (item.category === "پروژه") {
      return t("commandPalette.categories.project");
    }

    return t("commandPalette.categories.member");
  }

  const openPalette = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    const activeElement = document.activeElement;

    previousFocusRef.current =
      activeElement instanceof HTMLElement &&
      activeElement !== document.body &&
      !dialog.contains(activeElement)
        ? activeElement
        : triggerRef.current;

    setQuery("");
    dialog.showModal();
    setIsOpen(true);

    requestAnimationFrame(() => {
      if (dialog.open) inputRef.current?.focus();
    });
  }, [setQuery, setIsOpen]);

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [openPalette]);

  function handleClose() {
    setIsOpen(false);

    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;

    const skipFocusRestore = skipFocusRestoreRef.current;
    skipFocusRestoreRef.current = false;

    if (skipFocusRestore) return;

    requestAnimationFrame(() => {
      if (dialogRef.current?.open) return;

      if (previousFocus?.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }

      if (document.activeElement !== previousFocus || !previousFocus) {
        triggerRef.current?.focus({ preventScroll: true });
      }
    });
  }

  function selectCommand(path: string) {
    const destination = resolvePath(path, pathname);

    skipFocusRestoreRef.current = shouldResetScroll(
      pathname,
      destination.pathname,
      "PUSH",
      destination.hash,
    );

    dialogRef.current?.close();
    navigate(path);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    const buttons = Array.from(
      dialogRef.current?.querySelectorAll<HTMLButtonElement>(
        "[data-command]",
      ) ?? [],
    );

    if (!buttons.length) return;

    event.preventDefault();

    const index = buttons.findIndex(
      (button) => button === document.activeElement,
    );

    const next = event.key === "ArrowDown" ? index + 1 : index - 1;

    if (next < 0 && index === 0) inputRef.current?.focus();
    else buttons[(next + buttons.length) % buttons.length]?.focus();
  }

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  }

  return (
    <div className="command-palette-trigger">
      <button
        ref={triggerRef}
        type="button"
        onClick={openPalette}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="command-palette-dialog"
        aria-keyshortcuts="Meta+K Control+K"
      >
        {t("commandPalette.trigger")}
      </button>

      <kbd dir="ltr" className="command-palette__shortcut" aria-hidden="true">
        <span className="command-palette__mac-symbol">⌘</span>K / Ctrl+K
      </kbd>

      <dialog
        ref={dialogRef}
        id="command-palette-dialog"
        className="command-palette"
        aria-label={t("commandPalette.title")}
        onKeyDown={handleKeys}
        onClick={handleBackdrop}
        onClose={handleClose}
      >
        <div className="command-palette__content">
          <h2>{t("commandPalette.title")}</h2>

          <input
            ref={inputRef}
            type="search"
            dir="auto"
            aria-label={t("commandPalette.search")}
            placeholder={t("commandPalette.placeholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0])
                selectCommand(results[0].path);
            }}
          />

          <div className="command-palette__results">
            {results.map((item) => (
              <button
                key={item.id}
                type="button"
                data-command
                onClick={() => selectCommand(item.path)}
              >
                <span dir="auto">{getCommandTitle(item)}</span>
                <small>{getCommandCategory(item)}</small>
              </button>
            ))}

            {!results.length && (
              <p role="status">{t("commandPalette.noResults")}</p>
            )}
          </div>

          <div className="command-palette__close">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-keyshortcuts="Escape"
            >
              {t("commandPalette.close")}
            </button>

            <kbd
              dir="ltr"
              className="command-palette__close-hint"
              aria-hidden="true"
            >
              Esc
            </kbd>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default CommandPalette;
