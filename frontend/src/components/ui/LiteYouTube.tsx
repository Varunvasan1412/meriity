"use client";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Lite YouTube player, as in the HTML: only a poster and a play button until it's clicked, then the
 * youtube-nocookie player loads in place (no YouTube scripts or cookies before that).
 * While the client hasn't supplied a video ID yet (id = ""), clicking shows a small "Coming soon" note
 * instead of a broken embed.
 */
export default function LiteYouTube({
  id,
  title,
  className = "",
  children,
  playLabel,
  small,
  autoStart,
}: {
  id: string;
  title: string;
  className?: string;
  /** Poster content (image, title, labels). */
  children?: ReactNode;
  playLabel?: string;
  small?: boolean;
  /** Start playing straight away when the video changes (the visitor picked it from a list). */
  autoStart?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [soon, setSoon] = useState(false);

  // A new film (id or title) resets the player to its poster, or plays it if the visitor just picked it.
  useEffect(() => {
    setPlaying(!!autoStart && !!id);
    setSoon(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, title]);

  useEffect(() => {
    if (!soon) return;
    const t = window.setTimeout(() => setSoon(false), 2600);
    return () => window.clearTimeout(t);
  }, [soon]);

  const play = () => (id ? setPlaying(true) : setSoon(true));

  return (
    // The whole poster plays the film (as in the HTML); the button is the keyboard-accessible control.
    <div className={`lyt ${className}`} onClick={playing ? undefined : play}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {children}
          <button
            type="button"
            className={`lyt-play${small ? " sm" : ""}`}
            aria-label={playLabel ?? `Play ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              play();
            }}
          >
            <span aria-hidden />
          </button>
          {soon ? (
            <span className="lyt-soon" role="status">
              Coming soon
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}

/** Shared player styles (poster frame, play button with a soft pulse ring, the iframe). */
export const LYT_CSS = `
.lyt { position: relative; overflow: hidden; background: #0E0E10; }
.lyt iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.lyt-play { position: absolute; left: 50%; top: 50%; width: 76px; height: 76px; margin: -38px 0 0 -38px; border: 0; border-radius: 50%;
  background: #FB4B51; cursor: pointer; z-index: 2; transition: scale .4s cubic-bezier(.16,1,.3,1), background-color .3s; }
.lyt-play::before { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(251,75,81,.7);
  animation: lyt-ring 2.4s cubic-bezier(.16,1,.3,1) infinite; pointer-events: none; }
.lyt-play span { position: absolute; left: 50%; top: 50%; margin: -13px 0 0 -8px; border-style: solid; border-width: 13px 0 13px 22px;
  border-color: transparent transparent transparent #fff; }
.lyt:hover .lyt-play { scale: 1.08; }
.lyt-play:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
.lyt-play.sm { width: 48px; height: 48px; margin: -24px 0 0 -24px; }
.lyt-play.sm span { margin: -8px 0 0 -5px; border-width: 8px 0 8px 14px; }
.lyt-soon { position: absolute; left: 50%; bottom: 16px; z-index: 3; translate: -50% 0; padding: 7px 12px; border-radius: 999px;
  background: rgba(14,14,16,.82); color: #fff; font-size: 13px; font-weight: 700; white-space: nowrap; animation: lyt-in .35s cubic-bezier(.16,1,.3,1); }
@keyframes lyt-ring { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.6); opacity: 0; } }
@keyframes lyt-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .lyt-play::before { animation: none; display: none; } }
`;
