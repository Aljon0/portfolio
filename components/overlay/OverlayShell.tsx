"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollLock } from "@/hooks/useScrollLock";
import { gsap } from "@/lib/animations/gsap";
import { CLOSE_OVERLAYS_EVENT } from "@/lib/overlay";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface OverlayShellProps {
  label: string;
  /** Called after the exit animation has finished. */
  onClose: () => void;
  /** The scroll position resets to the top whenever this changes. */
  scrollKey?: string;
  /** Shown at the top-left, opposite the close button (for example a back button). */
  topLeft?: ReactNode;
  children: ReactNode;
}

export function OverlayShell({ label, onClose, scrollKey, topLeft, children }: OverlayShellProps) {
  const reducedMotion = useReducedMotion();
  useScrollLock();

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const restoreFocusRef = useRef(true);

  const requestClose = useCallback(
    (restoreFocus: boolean) => {
      if (closingRef.current) return;
      closingRef.current = true;
      restoreFocusRef.current = restoreFocus;

      const panel = panelRef.current;
      const backdrop = backdropRef.current;
      if (reducedMotion || !panel || !backdrop) {
        onClose();
        return;
      }

      gsap.to(panel, { opacity: 0, y: 24, duration: 0.25, ease: "power2.in" });
      gsap.to(backdrop, { opacity: 0, duration: 0.3, onComplete: onClose });
    },
    [onClose, reducedMotion],
  );

  // Entrance: same recipe as the AI overlay.
  useEffect(() => {
    if (reducedMotion) return;
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;

    const context = gsap.context(() => {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      gsap.fromTo(
        panel,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
      );
    });
    return () => context.revert();
  }, [reducedMotion]);

  // Opening the assistant or the console closes this overlay (no stacked layers).
  useEffect(() => {
    const onCloseOverlays = () => requestClose(false);
    window.addEventListener(CLOSE_OVERLAYS_EVENT, onCloseOverlays);
    return () => window.removeEventListener(CLOSE_OVERLAYS_EVENT, onCloseOverlays);
  }, [requestClose]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [scrollKey]);

  // Focus: move in, trap Tab, close on Escape, give focus back on exit.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose(true);
        return;
      }
      if (event.key !== "Tab") return;

      const root = rootRef.current;
      if (!root) return;
      const focusable = root.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (restoreFocusRef.current) previous?.focus();
    };
  }, [requestClose]);

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-70"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={() => requestClose(true)}
        className="absolute inset-0 bg-canvas/55 backdrop-blur-xl"
      />

      {topLeft ? <div className="absolute left-4 top-4 z-10 sm:left-6 sm:top-6">{topLeft}</div> : null}

      <button
        ref={closeRef}
        type="button"
        onClick={() => requestClose(true)}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas/60 text-muted backdrop-blur-sm transition-colors hover:border-accent hover:text-fg sm:right-6 sm:top-6"
      >
        <X size={18} aria-hidden="true" />
      </button>

      <div
        ref={scrollerRef}
        className="absolute inset-0 overflow-y-auto"
        onClick={(event) => {
          // A click on the blurred area beside the content closes the overlay.
          if (event.target === event.currentTarget) requestClose(true);
        }}
      >
        <div ref={panelRef} className="mx-auto w-full max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pt-24">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}