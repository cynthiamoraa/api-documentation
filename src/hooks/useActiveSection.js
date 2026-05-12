// src/hooks/useActiveSection.js
import { useState, useEffect, useRef } from "react";

/**
 * Tracks which section is currently visible in the viewport.
 * Returns the id of the section whose top is closest to the top of the viewport.
 *
 * @param {string[]} sectionIds - Array of element IDs to observe
 * @param {number}   offset     - px to subtract from top (e.g. header height)
 */
export function useActiveSection(sectionIds, offset = 80) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (!sectionIds.length) return;

    const elements = sectionIds
      .map((id) => document.getElementById(`section-${id}`))
      .filter(Boolean);

    if (!elements.length) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible entry
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const rawId = visible[0].target.id; // "section-connect"
          setActiveId(rawId.replace("section-", ""));
        }
      },
      {
        rootMargin: `-${offset}px 0px -40% 0px`,
        threshold: 0,
      }
    );

    elements.forEach((el) => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, [sectionIds, offset]);

  return activeId;
}
