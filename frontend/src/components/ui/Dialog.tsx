"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { getLenis } from "@/lib/lenis";

/**
 * Small modal dialog (28 Nov) for the guides download form and the careers application form, as in the client's
 * HTML (.dlm / .am): dimmed, blurred backdrop, white box, × button, Esc / backdrop click to close, focus moves into
 * the form and back to the button that opened it. Page scrolling (Lenis) pauses while it's open.
 */
export const DIALOG_CSS = `
.dg { position: fixed; inset: 0; z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(14,14,16,.6);
  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); animation: dg-fade .35s ease both; }
@keyframes dg-fade { from { opacity: 0; } }
.dg-box { position: relative; width: min(var(--dg-w, 520px), 100%); max-height: calc(100vh - 40px); max-height: calc(100dvh - 40px); overflow: auto; overscroll-behavior: contain;
  border-radius: 24px; background: #fff; color: #111; padding: 28px 22px; animation: dg-in .55s cubic-bezier(.16,1,.3,1) both; }
@keyframes dg-in { from { opacity: 0; transform: translateY(24px) scale(.98); } }
.dg-x { position: absolute; top: 14px; right: 14px; width: 40px; height: 40px; border-radius: 50%; border: 0; background: #F2F2F3; color: #111; font-size: 22px; line-height: 1; cursor: pointer;
  transition: background-color .3s; }
.dg-x:hover { background: #E4E2E8; }
.dg-box .gm-eyebrow { margin-bottom: 0; }
.dg-box h2 { margin: 6px 0 8px; padding-right: 40px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 28px; line-height: 1.1; font-weight: 900; letter-spacing: -.8px; }
.dg-box > p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.dg-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 20px; }
.dg-form label { display: grid; gap: 6px; font-size: 14px; font-weight: 600; color: #111; }
.dg-form input, .dg-form textarea { min-width: 0; width: 100%; box-sizing: border-box; min-height: 52px; padding: 0 14px; border-radius: 10px; border: 1.5px solid #D6D4DC; background: #fff;
  color: #111; font: inherit; font-size: 16px; }
.dg-form input:focus, .dg-form textarea:focus { outline: 3px solid rgba(208,60,68,.25); border-color: #D03C44; }
.dg-form textarea { min-height: 100px; padding: 12px 14px; resize: vertical; }
.dg-form input[type=file] { padding: 12px; min-height: 0; }
.dg-form .chk { display: flex; gap: 10px; align-items: flex-start; font-weight: 500; color: #5A5664; }
.dg-form .chk input { min-height: 0; width: 18px; height: 18px; margin-top: 2px; flex: none; accent-color: #D03C44; }
.dg-form .gm-btn { width: 100%; margin-top: 6px; border: 0; cursor: pointer; font-size: 17px; }
.dg-form .gm-btn:disabled { opacity: .6; cursor: default; }
.dg-ok { margin-top: 18px !important; padding: 18px; border-radius: 14px; background: #EAF6EE; color: #1F6B3A !important; font-weight: 600; }
.dg-err { margin-top: 12px !important; color: #C4323A !important; font-size: 14px !important; }
@media (min-width: 641px) {
  .dg-box { padding: 36px; }
  .dg-form.two { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .dg-form.two .wide, .dg-form.two .gm-btn { grid-column: span 2; }
}
`;

export default function Dialog({ open, onClose, label, width, children }: { open: boolean; onClose: () => void; label: string; width?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    const lenis = getLenis();
    lenis?.stop();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    const t = window.setTimeout(() => box.current?.querySelector<HTMLElement>("input:not([type=hidden]), textarea, button.dg-x")?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", key);
      window.clearTimeout(t);
      lenis?.start();
      last?.focus?.();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="dg" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dg-box" ref={box} data-lenis-prevent style={width ? { ["--dg-w" as string]: `${width}px` } : undefined}>
        <button className="dg-x" type="button" aria-label="Close" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
