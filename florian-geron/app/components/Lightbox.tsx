import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "@remix-run/react";
import { photoUrl } from "~/components/Photo";

/**
 * One lightbox for the whole site. A photo becomes enlargeable with
 * <Photo lightbox />, which marks it with data-lightbox-* attributes.
 * When one opens, every marked photo on the page (in reading order) becomes
 * the list that the arrow keys and the ‹ › buttons step through.
 */
type Item = { src: string; alt: string };

const OpenLightbox = createContext<(trigger: HTMLElement) => void>(() => {});

export function useOpenLightbox() {
  return useContext(OpenLightbox);
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  const open = useCallback((el: HTMLElement) => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox-src]"));
    setItems(nodes.map((n) => ({ src: n.dataset.lightboxSrc ?? "", alt: n.dataset.lightboxAlt ?? "" })));
    setIndex(Math.max(0, nodes.indexOf(el)));
    trigger.current = el;
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  const step = useCallback(
    (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length)),
    [items.length],
  );

  const isOpen = index !== null;

  // Keyboard, scroll lock and focus while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [isOpen, close, step]);

  // Load the neighbours in the background so stepping feels instant.
  useEffect(() => {
    if (index === null || items.length < 2) return;
    for (const i of [index + 1, index - 1]) {
      const item = items[(i + items.length) % items.length];
      new Image().src = photoUrl(item.src);
    }
  }, [index, items]);

  // Close when navigating to another page.
  useEffect(() => setIndex(null), [location.pathname]);

  const item = index === null ? null : items[index];
  const many = items.length > 1;
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  const navButton =
    "absolute top-1/2 -translate-y-1/2 text-white text-5xl leading-none px-3 py-2 rounded-full hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <OpenLightbox.Provider value={open}>
      {children}
      {item && (
        // Clicking the dark backdrop closes; clicks on the photo or buttons do not.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-75"
          role="dialog"
          aria-modal="true"
          aria-label={item.alt || "Photo"}
          onClick={close}
        >
          <button
            ref={closeButton}
            onClick={close}
            className="absolute top-6 right-6 text-white text-3xl font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            aria-label="Close (Esc)"
          >
            &times;
          </button>
          {many && (
            <>
              <button onClick={(e) => { stop(e); step(-1); }} className={`${navButton} left-2 sm:left-6`} aria-label="Previous photo (←)">
                &#8249;
              </button>
              <button onClick={(e) => { stop(e); step(1); }} className={`${navButton} right-2 sm:right-6`} aria-label="Next photo (→)">
                &#8250;
              </button>
            </>
          )}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
          <img
            key={item.src}
            src={photoUrl(item.src)}
            alt={item.alt}
            onClick={stop}
            className="max-w-[90%] max-h-[85vh] rounded-lg shadow-2xl"
          />
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
          <p onClick={stop} className="mt-3 px-4 text-center text-sm text-white/90">
            {item.alt}
            {many && <span className="ml-2 text-white/60">{index! + 1} / {items.length}</span>}
          </p>
        </div>
      )}
    </OpenLightbox.Provider>
  );
}
