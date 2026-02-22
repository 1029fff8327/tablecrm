"use client";

import * as React from "react";

export function useOutsideClick(
  ref: React.RefObject<HTMLElement>,
  enabled: boolean,
  onOutside: () => void
) {
  React.useEffect(() => {
    if (!enabled) return;

    function handler(e: MouseEvent | TouchEvent) {
      const el = ref.current;
      const target = e.target as Node | null;
      if (!el || !target) return;
      if (!el.contains(target)) onOutside();
    }

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [enabled, onOutside, ref]);
}