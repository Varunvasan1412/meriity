/**
 * Admin panel styles, in the website's own language: Inter Tight display headlines at 900 with tight tracking, coral
 * uppercase eyebrows, night/navy heroes with drifting light and the chevron mark, pill buttons with a sliding arrow,
 * and the navy "rising fill" hover from the culture and careers pages (no lifts).
 */
export const ADMIN_CSS = `
.stinger { display: none !important; }
html, body { background: #F4F4F6; }
.ad { --night: #0E0E10; --navy: #14305E; --navy-d: #093160; --coral: #EC565D; --coral-l: #FF8A8E; --coral-d: #C4323A; --ink: #111; --mute: #5A5664; --line: #E4E2E8; --soft: #F4F4F6;
  --display: var(--font-display-face), 'Inter Tight', sans-serif; --ease: cubic-bezier(.16,1,.3,1);
  min-height: 100vh; color: var(--ink); font-family: var(--font-body-face), Inter, system-ui, sans-serif; font-size: 15px; -webkit-font-smoothing: antialiased; }
.ad *, .ad *::before, .ad *::after { box-sizing: border-box; }
/* :where() keeps these resets at zero specificity. Before 30 Nov (late) ".ad button { color: inherit }" outranked
   ".ad-btn { color: #fff }", so dark/coral buttons took the text colour around them (unreadable "Set it up"). */
:where(.ad) button, :where(.ad) input, :where(.ad) select, :where(.ad) textarea { font: inherit; color: inherit; }
:where(.ad) a { color: inherit; }
.ad :focus-visible { outline: 2px solid var(--coral); outline-offset: 2px; }
.ad .disp { font-family: var(--display); font-weight: 900; letter-spacing: -.04em; line-height: .98; }
.ad .eyebrow { margin: 0 0 12px; font-size: 12.5px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: var(--coral-d); }
.ad .eyebrow.light { color: var(--coral-l); }
.ad .red { color: var(--coral); }

/* ---------- buttons ---------- */
.ad-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 46px; padding: 0 22px; border-radius: 999px; border: 0; cursor: pointer;
  background: var(--coral); color: #fff; font-weight: 800; font-size: 15px; text-decoration: none; white-space: nowrap; transition: background .3s, color .3s, border-color .3s, opacity .2s; }
.ad-btn:hover { background: #D03C44; }
.ad-btn .arr { display: inline-block; transition: transform .5s var(--ease); }
.ad-btn:hover .arr { transform: translateX(4px); }
.ad-btn:disabled { opacity: .55; cursor: default; }
.ad-btn.ghost { background: #fff; color: var(--ink); border: 1.5px solid #D6D3DD; }
.ad-btn.ghost:hover { border-color: var(--ink); background: #fff; }
.ad-btn.dark { background: var(--ink); }
.ad-btn.dark:hover { background: var(--navy); }
.ad-btn.light { background: rgba(255,255,255,.1); color: #fff; border: 1.5px solid rgba(255,255,255,.22); }
.ad-btn.light:hover { background: rgba(255,255,255,.18); border-color: rgba(255,255,255,.5); }
.ad-btn.danger { background: #fff; color: var(--coral-d); border: 1.5px solid #F1C6C8; }
.ad-btn.danger:hover { background: #FFF1F1; border-color: var(--coral); }
.ad-btn.sm { min-height: 38px; padding: 0 16px; font-size: 14px; }
.ad-btn.full { width: 100%; }
.ad-link { white-space: nowrap; flex: none; padding: 0; border: 0; background: none; color: var(--coral-d); font-weight: 800; cursor: pointer; text-decoration: none; }
.ad-link:hover { color: var(--navy); }

/* ---------- fields ---------- */
.ad-field { display: grid; gap: 7px; margin-bottom: 16px; font-size: 13.5px; font-weight: 700; color: #2B2833; }
.ad-field .hint { font-weight: 500; color: var(--mute); }
.ad-field input, .ad-field select, .ad-field textarea { width: 100%; min-height: 48px; padding: 11px 14px; border-radius: 12px; border: 1.5px solid #D6D3DD; background: #fff; font-weight: 500; font-size: 15px;
  transition: border-color .25s, box-shadow .25s; }
.ad-field textarea { min-height: 120px; resize: vertical; line-height: 1.55; }
.ad-field input:hover, .ad-field select:hover, .ad-field textarea:hover { border-color: #B9B5C3; }
.ad-field input:focus, .ad-field select:focus, .ad-field textarea:focus { outline: none; border-color: var(--coral); box-shadow: 0 0 0 4px rgba(236,86,93,.14); }
.ad-field [aria-invalid="true"] { border-color: var(--coral); }
.ad-field .err { font-weight: 600; color: var(--coral-d); }
.ad-field.code input { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 22px; letter-spacing: .35em; text-align: center; }
.ad-checks { list-style: none; margin: -6px 0 16px; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 12px; font-size: 13px; color: var(--mute); }
.ad-checks li { display: flex; align-items: center; gap: 7px; transition: color .3s; }
.ad-checks li::before { content: ""; width: 14px; height: 14px; flex: none; border-radius: 50%; border: 1.5px solid #C9C6D1; transition: background .3s, border-color .3s; }
.ad-checks li.ok { color: #17643A; }
.ad-checks li.ok::before { border-color: #2E9E5B; background: #2E9E5B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3.5 7.2l2.2 2.2 4.8-4.8' fill='none' stroke='white' stroke-width='1.8'/%3E%3C/svg%3E") center/100% no-repeat; }
.ad-msg { margin: 14px 0 0; padding: 12px 14px; border-radius: 12px; font-size: 14px; line-height: 1.5; background: #FFF1F1; color: #8A2328; }
.ad-msg.ok { background: #E8F7EE; color: #17643A; }
.ad-msg.info { background: #EEF2F9; color: var(--navy); }

/* ---------- auth screens: the site's hero, with the form on a card ---------- */
.ad-auth { position: relative; isolation: isolate; overflow: hidden; min-height: 100vh; display: grid; grid-template-columns: minmax(0, 1fr); background: radial-gradient(90% 70% at 85% 10%, #1C2A4A 0%, #0E0E10 60%); color: #fff; }
.ad-orbs { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.ad-orbs i { position: absolute; border-radius: 50%; filter: blur(90px); animation: ad-drift 20s ease-in-out infinite alternate; }
.ad-orbs i:nth-child(1) { width: 52vw; height: 52vw; right: -12vw; top: -24vw; background: #1C3D73; opacity: .75; }
.ad-orbs i:nth-child(2) { width: 34vw; height: 34vw; left: -14vw; bottom: -18vw; background: #D03C44; opacity: .16; animation-duration: 26s; animation-direction: alternate-reverse; }
.ad-orbs::after { content: ""; position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.08) 1px, transparent 1.3px); background-size: 22px 22px;
  mask-image: radial-gradient(60% 70% at 30% 40%, #000 0%, transparent 75%); -webkit-mask-image: radial-gradient(60% 70% at 30% 40%, #000 0%, transparent 75%); }
@keyframes ad-drift { to { transform: translate3d(-5vw, 4vw, 0) scale(1.1); } }
@media (prefers-reduced-motion: reduce) { .ad-orbs i { animation: none; } }
.ad-auth-brand { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: 32px 24px 8px; }
.ad-auth-brand img { height: 34px; width: auto; max-width: none; align-self: flex-start; object-fit: contain; } /* coral logo, as on the website */
.ad-auth-brand h1 { margin: 0; font-size: clamp(40px, 5.2vw, 84px); }
.ad-auth-brand p { margin: 18px 0 0; max-width: 460px; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.ad-auth-list { display: none; list-style: none; margin: 0; padding: 22px 0 0; border-top: 1px solid rgba(255,255,255,.14); gap: 10px 28px; font-size: 14.5px; color: #B9B6C2; }
.ad-auth-list li { display: flex; align-items: center; gap: 10px; }
.ad-auth-list li::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); box-shadow: 0 0 0 4px rgba(236,86,93,.18); }
.ad-auth-form { display: flex; align-items: center; justify-content: center; padding: 24px 16px 48px; }
.ad-card { width: 100%; max-width: 460px; padding: 34px 30px; border-radius: 28px; background: #fff; color: var(--ink); box-shadow: 0 70px 120px -60px rgba(0,0,0,.9); }
.ad-card h2 { margin: 0 0 8px; font-size: 32px; }
.ad-card p.sub { margin: 0 0 24px; color: var(--mute); line-height: 1.55; }
.ad-mark { position: absolute; right: -40px; bottom: -60px; width: 340px; color: rgba(255,255,255,.04); z-index: -1; }
@media (min-width: 1024px) {
  .ad-auth { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); }
  .ad-auth-brand { padding: 48px 56px; }
  .ad-auth-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ad-auth-form { padding: 48px; }
  .ad-card { padding: 44px 40px; }
}

/* ---------- shell ---------- */
.ad-shell { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr; min-height: 100vh; }
.ad-side { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 10px; padding: 10px 14px; overflow-x: auto; scrollbar-width: none; isolation: isolate;
  background: radial-gradient(120% 50% at 0% 0%, #1C2A4A 0%, #0E0E10 70%); color: #fff; }
.ad-side::-webkit-scrollbar { display: none; }
.ad-side .logo { height: 24px; width: auto; max-width: none; flex: none; align-self: center; object-fit: contain; margin-right: 6px; }
.ad-nav { display: flex; gap: 2px; }
.ad-nav p { display: none; }
.ad-nav button { position: relative; display: flex; align-items: center; gap: 11px; white-space: nowrap; padding: 10px 12px; border-radius: 12px; border: 0; background: none; color: #B9B6C2; font-weight: 700; font-size: 15px; cursor: pointer;
  transition: color .3s, background .3s; }
.ad-nav button svg { width: 19px; height: 19px; flex: none; opacity: .85; }
.ad-nav button:hover { color: #fff; background: rgba(255,255,255,.05); }
.ad-nav button[aria-current="page"] { color: #fff; background: rgba(255,255,255,.08); }
.ad-nav button[aria-current="page"]::before { content: ""; position: absolute; left: -14px; top: 10px; bottom: 10px; width: 3px; border-radius: 0 3px 3px 0; background: var(--coral); }
.ad-nav .n { margin-left: auto; min-width: 22px; height: 22px; padding: 0 7px; border-radius: 999px; background: var(--coral); color: #fff; font-size: 12px; font-weight: 800; display: grid; place-items: center; }
.ad-me { position: relative; }
.ad-mob-out { color: var(--coral-l) !important; }
@media (min-width: 1100px) {
  .ad-shell { grid-template-columns: 268px minmax(0, 1fr); grid-template-rows: 1fr; }
  .ad-side { height: 100vh; flex-direction: column; align-items: stretch; gap: 0; padding: 26px 14px 18px; overflow: hidden auto; }
  .ad-side .logo { height: 30px; margin: 2px 12px 34px; align-self: flex-start; }
  .ad-nav { flex-direction: column; }
  .ad-nav p { display: block; margin: 18px 12px 8px; font-size: 11px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: #6F6B7B; }
  .ad-nav p:first-child { margin-top: 0; }
  .ad-mob-out { display: none !important; }
  /* Before 30 Nov (late), the always-open profile block (now the profile menu, see the end of this file):
  .ad-me { display: block; margin-top: auto; padding: 16px 12px 0; border-top: 1px solid rgba(255,255,255,.1); }
  .ad-me .who { display: flex; align-items: center; gap: 12px; }
  .ad-me b { display: block; font-size: 14.5px; color: #fff; }
  .ad-me small { display: block; font-size: 12.5px; color: #9E9AAA; }
  .ad-me .row { display: flex; gap: 16px; margin-top: 14px; }
  .ad-me .row button { padding: 0; border: 0; background: none; color: #C9C6D1; font-weight: 700; font-size: 13.5px; cursor: pointer; }
  .ad-me .row button:hover { color: #fff; }
  .ad-me .row button.out { color: var(--coral-l); }
  */
}
.ad-av { flex: none; display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(140deg, #1C3D73, #14305E); color: #fff; font-family: var(--display); font-weight: 800; font-size: 14px; letter-spacing: .02em; }
.ad-av.coral { background: linear-gradient(140deg, #F06A71, #D03C44); }
.ad-av.sm { width: 34px; height: 34px; font-size: 12.5px; }
.ad-main { min-width: 0; padding: 28px 18px 80px; }
@media (min-width: 1100px) { .ad-main { padding: 44px 48px 96px; } }
@media (min-width: 1500px) { .ad-main { padding: 48px 64px 96px; } }

.ad-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 28px; margin-bottom: 24px; }
.ad-head h1 { margin: 0; font-size: clamp(28px, 2.5vw, 38px); line-height: 1.04; } /* was clamp(38px, 4.4vw, 64px) */
.ad-head .lead { margin: 8px 0 0; max-width: 640px; font-size: 15.5px; line-height: 1.55; color: var(--mute); }
.ad-head .acts { display: flex; flex-wrap: wrap; gap: 10px; }

/* ---------- cards and the navy rising fill ---------- */
.ad-panel { position: relative; border-radius: 22px; background: #fff; border: 1px solid var(--line); overflow: hidden; }
.ad-panel > header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 20px 22px 0; }
.ad-panel > header h2 { margin: 0; font-family: var(--display); font-size: 20px; font-weight: 800; letter-spacing: -.02em; }
.ad-pad { padding: 22px; }
.rise { position: relative; isolation: isolate; overflow: hidden; }
.rise::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--navy-d); transform: scaleY(0); transform-origin: bottom; transition: transform .7s var(--ease); }
@media (hover: hover) { .rise:hover::before { transform: scaleY(1); } }
.rise.soft::before { background: #EEF2F9; }

/* ---------- dashboard ---------- */
.ad-hero { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr); gap: 26px; padding: 30px 26px; border-radius: 28px; margin-bottom: 18px;
  background: radial-gradient(90% 120% at 90% 0%, #1C3D73 0%, #14305E 35%, #0E0E10 100%); color: #fff; }
.ad-hero .ad-mark { width: 300px; right: -30px; bottom: -70px; color: rgba(255,255,255,.05); }
.ad-hero h1 { margin: 0; font-size: clamp(30px, 3vw, 46px); } /* was clamp(36px, 4vw, 60px) */
.ad-hero p { margin: 12px 0 20px; max-width: 520px; font-size: 16px; line-height: 1.55; color: #C7CFE0; }
.ad-hero .acts { display: flex; flex-wrap: wrap; gap: 10px; }
.ad-hero-chart { align-self: end; }
.ad-hero-chart small { display: block; margin-bottom: 10px; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-l); }
.ad-bars { display: flex; align-items: flex-end; gap: 6px; height: 120px; }
.ad-bars span { position: relative; flex: 1; min-height: 3px; border-radius: 6px 6px 2px 2px; background: rgba(255,255,255,.16); transform-origin: bottom; }
.ad-bars span.today { background: var(--coral); }
.ad-bars span:hover { background: rgba(255,255,255,.4); }
.ad-bars span.today:hover { background: var(--coral-l); }
.ad-bars span em { position: absolute; left: 50%; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 3px 7px; border-radius: 6px; background: #fff; color: var(--ink); font-style: normal; font-size: 11.5px; font-weight: 800; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .2s; }
.ad-bars span:hover em { opacity: 1; }
.ad-bars-x { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11.5px; color: #9EA9C2; }
@media (min-width: 1100px) { .ad-hero { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); padding: 42px 44px; gap: 48px; } }

.ad-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-bottom: 18px; }
@media (min-width: 1300px) { .ad-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.ad-stat { display: flex; flex-direction: column; gap: 6px; padding: 22px; border-radius: 22px; background: #fff; border: 1px solid var(--line); text-align: left; cursor: pointer; }
.ad-stat .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ad-stat small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); transition: color .5s; }
.ad-stat .flag { padding: 3px 10px; border-radius: 999px; background: #FFE5E6; color: #B42A31; font-size: 12px; font-weight: 800; transition: background .5s, color .5s; }
.ad-stat b { font-family: var(--display); font-size: clamp(34px, 2.8vw, 44px); line-height: 1; font-weight: 900; letter-spacing: -.04em; transition: color .5s; }
.ad-stat .sub { font-size: 14px; color: var(--mute); transition: color .5s; }
.ad-stat svg { width: 100%; height: 44px; margin-top: 8px; overflow: visible; }
.ad-stat svg path.line { fill: none; stroke: var(--coral); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: stroke .5s; }
.ad-stat svg path.area { fill: rgba(236,86,93,.1); transition: fill .5s; }
@media (hover: hover) {
  .ad-stat:hover small { color: var(--coral-l); }
  .ad-stat:hover b { color: #fff; }
  .ad-stat:hover .sub { color: #C7CFE0; }
  .ad-stat:hover .flag { background: var(--coral); color: #fff; }
  .ad-stat:hover svg path.line { stroke: #fff; }
  .ad-stat:hover svg path.area { fill: rgba(255,255,255,.1); }
}

.ad-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-bottom: 18px; }
@media (min-width: 1100px) { .ad-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ad-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ad-hbars { list-style: none; margin: 0; padding: 16px 22px 22px; display: grid; gap: 14px; }
.ad-hbars li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 12px; font-size: 14px; }
.ad-hbars li b { font-family: var(--display); font-weight: 800; }
.ad-hbars .track { grid-column: 1 / -1; height: 8px; border-radius: 99px; background: var(--soft); overflow: hidden; }
.ad-hbars .track i { display: block; height: 100%; border-radius: 99px; background: var(--navy); transform-origin: left; }
.ad-hbars li.hot .track i { background: var(--coral); }
.ad-list { list-style: none; margin: 0; padding: 8px 0 0; }
.ad-list li + li { border-top: 1px solid var(--line); }
.ad-list button { width: 100%; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 4px 14px; padding: 14px 22px; border: 0; background: none; text-align: left; cursor: pointer; }
.ad-list button b { font-weight: 700; transition: color .5s; }
.ad-list button small { grid-column: 2; display: block; color: var(--mute); font-size: 13px; transition: color .5s; }
.ad-list .ad-av { grid-row: span 2; }
.ad-list .ad-pill { grid-row: span 2; grid-column: 3; }
@media (hover: hover) { .ad-list button.rise:hover b { color: #fff; } .ad-list button.rise:hover small { color: #C7CFE0; } }
.ad-empty { padding: 34px 22px; color: var(--mute); text-align: center; }
.ad-empty b { display: block; margin-bottom: 4px; font-family: var(--display); font-size: 19px; color: var(--ink); }

/* ---------- inbox ---------- */
.ad-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.ad-tabs button { display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid #D6D3DD; background: #fff; font-size: 14px; font-weight: 700; color: var(--mute); cursor: pointer; transition: color .3s, border-color .3s, background .3s; }
.ad-tabs button:hover { color: var(--ink); border-color: var(--ink); }
.ad-tabs button[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
.ad-tabs button i { font-style: normal; font-size: 12px; opacity: .7; }
.ad-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 16px; }
.ad-search { position: relative; flex: 1 1 260px; }
.ad-search svg { position: absolute; left: 16px; top: 50%; width: 18px; height: 18px; transform: translateY(-50%); color: #8A8696; }
.ad-search input { width: 100%; min-height: 48px; padding: 0 16px 0 44px; border-radius: 999px; border: 1.5px solid #D6D3DD; background: #fff; font-size: 15px; transition: border-color .25s, box-shadow .25s; }
.ad-search input:focus, .ad-select:focus { outline: none; border-color: var(--coral); box-shadow: 0 0 0 4px rgba(236,86,93,.14); }
.ad-select { min-height: 48px; padding: 0 40px 0 16px; border-radius: 999px; border: 1.5px solid #D6D3DD; max-width: 260px; font-weight: 600; appearance: none; cursor: pointer;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23111' stroke-width='1.6'/%3E%3C/svg%3E") right 16px center / 12px no-repeat; }
.ad-table-w { border-radius: 22px; background: #fff; border: 1px solid var(--line); overflow-x: auto; }
.ad-table { width: 100%; border-collapse: collapse; min-width: 860px; }
.ad-table th { padding: 14px 18px; border-bottom: 1px solid var(--line); font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--mute); text-align: left; white-space: nowrap; }
.ad-table td { position: relative; padding: 16px 18px; border-bottom: 1px solid var(--line); vertical-align: middle; font-size: 14.5px; }
.ad-table tr:last-child td { border-bottom: 0; }
.ad-table tbody tr { cursor: pointer; }
.ad-table tbody tr td { background: linear-gradient(#EEF2F9, #EEF2F9) bottom / 100% 0% no-repeat; transition: background-size .55s var(--ease); }
@media (hover: hover) { .ad-table tbody tr:hover td { background-size: 100% 100%; } }
.ad-table tbody tr:focus-visible { outline: 2px solid var(--coral); outline-offset: -2px; }
.ad-table .who { display: flex; align-items: center; gap: 12px; min-width: 220px; }
.ad-table .who b { display: block; font-weight: 700; }
.ad-table .who small, .ad-table td small { display: block; margin-top: 2px; color: var(--mute); font-size: 13px; }
.ad-table tr.unread .who b { font-weight: 800; }
.ad-table tr.unread .who .ad-av::after { content: ""; position: absolute; }
.ad-dot { position: absolute; left: 6px; top: 50%; width: 7px; height: 7px; margin-top: -3.5px; border-radius: 50%; background: var(--coral); box-shadow: 0 0 0 3px rgba(236,86,93,.18); }
.ad-clip { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; max-width: 380px; color: #2B2833; }
.ad-pager { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; color: var(--mute); font-size: 14px; }
.ad-pager b { color: var(--ink); font-weight: 700; }
.ad-pager div { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.ad-pager .pg { display: inline-grid; place-items: center; min-width: 36px; height: 36px; padding: 0 10px; border-radius: 999px; border: 1.5px solid #D6D3DD; background: #fff; font-size: 14px; font-weight: 700; color: var(--ink); cursor: pointer; transition: border-color .25s, background .25s, color .25s; }
.ad-pager .pg:hover:not(:disabled) { border-color: var(--ink); }
.ad-pager .pg[aria-current="page"] { background: var(--navy); border-color: var(--navy); color: #fff; }
.ad-pager .pg:disabled { opacity: .4; cursor: default; }
.ad-pager .gap { padding: 0 4px; }
.ad-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 800; white-space: nowrap; }
.ad-pill::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.ad-pill.coral { background: #FFE5E6; color: #B42A31; }
.ad-pill.amber { background: #FFF1D6; color: #8A5A00; }
.ad-pill.blue { background: #E3ECFB; color: #1D4D9A; }
.ad-pill.green { background: #E2F5E9; color: #17643A; }
.ad-pill.grey { background: #EEEDF1; color: #5A5664; }
.ad-pill.navy { background: var(--navy); color: #fff; }

/* ---------- drawer ---------- */
.ad-scrim { position: fixed; inset: 0; z-index: 80; background: rgba(14,14,16,.5); backdrop-filter: blur(2px); }
.ad-drawer { position: fixed; top: 0; right: 0; bottom: 0; z-index: 81; width: min(600px, 100%); display: flex; flex-direction: column; background: #fff; box-shadow: -40px 0 80px -40px rgba(0,0,0,.5); }
.ad-dh { position: relative; isolation: isolate; overflow: hidden; padding: 24px 26px 22px; background: radial-gradient(90% 140% at 100% 0%, #1C3D73 0%, #14305E 45%, #0E0E10 100%); color: #fff; }
.ad-dh .ad-mark { width: 180px; right: -20px; bottom: -50px; color: rgba(255,255,255,.06); }
.ad-dh .row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.ad-dh .eyebrow { margin-bottom: 14px; }
.ad-dh h2 { margin: 0; font-size: clamp(24px, 2.2vw, 30px); }
.ad-dh p { margin: 8px 0 0; color: #C7CFE0; font-size: 15px; word-break: break-word; }
.ad-dh .ad-pill { margin-top: 14px; }
.ad-x { flex: none; width: 42px; height: 42px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.25); background: rgba(255,255,255,.06); color: #fff; font-size: 20px; line-height: 1; cursor: pointer; transition: background .3s, border-color .3s; }
.ad-x:hover { background: rgba(255,255,255,.16); border-color: #fff; }
.ad-db { flex: 1; overflow-y: auto; padding: 22px 26px 30px; overscroll-behavior: contain; }
.ad-acts { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.ad-sec { margin: 26px 0 12px; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.ad-sec:first-child { margin-top: 0; }
.ad-quote { margin: 0; padding: 18px 20px; border-radius: 16px; background: var(--soft); border-left: 4px solid var(--coral); white-space: pre-wrap; line-height: 1.65; font-size: 15.5px; }
.ad-dl { display: grid; grid-template-columns: 130px minmax(0, 1fr); margin: 0; border-top: 1px solid var(--line); }
.ad-dl dt, .ad-dl dd { padding: 11px 0; border-bottom: 1px solid var(--line); }
.ad-dl dt { font-size: 13px; font-weight: 700; color: var(--mute); }
.ad-dl dd { margin: 0; word-break: break-word; }
.ad-dl dd a { color: var(--navy); font-weight: 600; }
.ad-status { display: flex; flex-wrap: wrap; gap: 6px; }
.ad-status button { padding: 9px 15px; border-radius: 999px; border: 1.5px solid #D6D3DD; background: #fff; font-size: 14px; font-weight: 700; color: var(--mute); cursor: pointer; transition: all .3s; }
.ad-status button:hover:not(:disabled) { border-color: var(--ink); color: var(--ink); }
.ad-status button[aria-pressed="true"] { background: var(--navy); border-color: var(--navy); color: #fff; }
.ad-status button:disabled { cursor: default; opacity: .6; }
.ad-df { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; padding: 16px 26px; border-top: 1px solid var(--line); background: #FAFAFB; }

/* ---------- modal ---------- */
.ad-modal { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; padding: 16px; background: rgba(14,14,16,.55); backdrop-filter: blur(3px); }
.ad-modal > div { position: relative; width: 100%; max-width: 520px; max-height: calc(100vh - 32px); overflow-y: auto; border-radius: 24px; background: #fff; padding: 30px 28px; box-shadow: 0 60px 120px -40px rgba(0,0,0,.6); }
.ad-modal h3 { margin: 0 0 8px; padding-right: 44px; font-family: var(--display); font-size: 22px; font-weight: 900; letter-spacing: -.03em; }
.ad-modal p.sub { margin: 0 0 20px; color: var(--mute); line-height: 1.55; }
.ad-modal .row { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; margin-top: 8px; }

/* ---------- team, security, activity ---------- */
.ad-role { display: inline-flex; align-items: center; min-height: 28px; padding: 0 12px; white-space: nowrap; border-radius: 999px; font-size: 12px; font-weight: 800; background: #EEF2F9; color: var(--navy); }
.ad-role.owner { background: var(--ink); color: #fff; }
.ad-role.admin { background: var(--navy); color: #fff; }
.ad-roles { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-bottom: 18px; }
@media (min-width: 800px) { .ad-roles { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1400px) { .ad-roles { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
.ad-roles li { list-style: none; padding: 18px; border-radius: 18px; background: #fff; border: 1px solid var(--line); }
.ad-roles li b { display: block; margin: 10px 0 6px; font-family: var(--display); font-size: 18px; transition: color .5s; }
.ad-roles li { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; font-size: 14px; line-height: 1.5; color: var(--mute); }
.ad-team-acts { text-align: right; width: 1%; }
.ad-qr { width: 196px; margin: 4px 0 14px; padding: 10px; border-radius: 16px; background: #fff; border: 1px solid var(--line); box-shadow: 0 18px 40px -28px rgba(14,14,16,.5); }
.ad-qr svg { display: block; width: 100%; height: auto; }
.ad-team-acts > span { display: inline-flex; flex-direction: column; align-items: flex-end; gap: 6px; font-size: 13.5px; }
.ad-link.danger { color: #B42A31; }
.ad-roles li span { font-size: 13.5px; line-height: 1.5; color: var(--mute); transition: color .5s; }
@media (hover: hover) { .ad-roles li.rise:hover b { color: #fff; } .ad-roles li.rise:hover span { color: #C7CFE0; } .ad-roles li.rise:hover .ad-role { background: var(--coral); color: #fff; } }
.ad-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; color: #17643A; }
.ad-badge.off { color: var(--mute); }
.ad-secgrid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: start; }
@media (min-width: 1100px) { .ad-secgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.ad-state { display: flex; align-items: center; gap: 14px; padding: 16px 18px; margin-bottom: 18px; border-radius: 16px; background: var(--soft); }
.ad-state .ic { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: #fff; color: var(--navy); }
.ad-state.on .ic { background: #2E9E5B; color: #fff; }
.ad-state b { display: block; font-family: var(--display); font-size: 17px; }
.ad-state span { font-size: 14px; color: var(--mute); }
.ad-key { display: block; margin: 4px 0 14px; padding: 14px 16px; border-radius: 12px; background: var(--ink); color: #fff; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 17px; letter-spacing: .08em; word-break: break-all; user-select: all; }
.ad-codes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 6px 0 16px; padding: 16px; border-radius: 14px; background: var(--soft); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; font-weight: 700; letter-spacing: .06em; }
.ad-steps { margin: 0 0 16px; padding-left: 20px; color: #2B2833; line-height: 1.7; }
.ad-tl { list-style: none; margin: 0; padding: 6px 0; }
.ad-tl li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 4px 14px; align-items: start; padding: 14px 22px; }
.ad-tl li + li { border-top: 1px solid var(--line); }
.ad-tl .ic { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #EEF2F9; color: var(--navy); }
.ad-tl .ic.bad { background: #FFE5E6; color: #B42A31; }
.ad-tl .ic.good { background: #E2F5E9; color: #17643A; }
.ad-tl .ic svg { width: 18px; height: 18px; }
.ad-tl b { font-weight: 700; }
.ad-tl small { display: block; margin-top: 2px; color: var(--mute); font-size: 13px; }
.ad-tl time { font-size: 13px; color: var(--mute); white-space: nowrap; }

.ad-toast { position: fixed; left: 50%; bottom: 26px; z-index: 95; display: flex; align-items: center; gap: 10px; transform: translateX(-50%); padding: 13px 20px; border-radius: 14px; background: var(--ink); color: #fff; font-weight: 700; box-shadow: 0 24px 50px -20px rgba(0,0,0,.6); }
.ad-toast::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); }
.ad-banner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; padding: 14px 18px; border-radius: 16px; background: #FFF6E5; color: #6B4A00; font-size: 14.5px; }
.ad-banner b { color: #3F2B00; }

/* ---------- 30 Nov (late): UI fixes ---------- */
/* password box with the eye button */
.ad-pw { position: relative; display: block; }
.ad-pw input { padding-right: 52px !important; }
.ad-pw .eye { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: 10px; background: none; color: #6F6B7B; cursor: pointer; transition: color .2s, background .2s; }
.ad-pw .eye:hover { color: var(--ink); background: var(--soft); }
.ad-pwtools { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: -8px 0 12px; font-size: 13.5px; }
.ad-pwtools .ad-link { display: inline-flex; align-items: center; gap: 6px; }
.ad-field input:disabled { background: var(--soft); color: var(--mute); cursor: not-allowed; }

/* team: compact role picker that matches the role badge, icon actions with tooltips */
.ad-rolesel { min-height: 28px; padding: 0 28px 0 12px; border-radius: 999px; border: 0; font-size: 12px; font-weight: 800; cursor: pointer; appearance: none;
  background: #EEF2F9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%2314305E' stroke-width='1.8'/%3E%3C/svg%3E") right 10px center / 9px no-repeat; color: var(--navy); transition: box-shadow .25s; }
.ad-rolesel.owner, .ad-rolesel.admin { color: #fff; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23fff' stroke-width='1.8'/%3E%3C/svg%3E"); }
.ad-rolesel.owner { background-color: var(--ink); }
.ad-rolesel.admin { background-color: var(--navy); }
.ad-rolesel:hover { box-shadow: 0 0 0 3px rgba(20,48,94,.14); }
.ad-rolesel:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(236,86,93,.35); }
.ad-rolesel option { background: #fff; color: var(--ink); }
.ad-table th.ad-th-acts { text-align: right; }
.ad-team-acts > span { flex-direction: row; align-items: center; gap: 4px; }
.ad-na { color: #B9B5C3; padding-right: 14px; }
.ad-ib { position: relative; display: inline-grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; border: 1.5px solid transparent; background: none; color: #4A4656; cursor: pointer; transition: color .25s, background .25s, border-color .25s; }
.ad-ib:hover { background: #fff; border-color: #D6D3DD; color: var(--navy); }
.ad-ib.danger { color: #B42A31; }
.ad-ib.danger:hover { background: #FFF1F1; border-color: #F1C6C8; color: #B42A31; }
.ad-ib.on { color: #17643A; }
.ad-ib[data-tip]::after { content: attr(data-tip); position: absolute; right: 0; bottom: calc(100% + 8px); padding: 6px 10px; border-radius: 8px; background: var(--ink); color: #fff; font-size: 12.5px; font-weight: 700; white-space: nowrap; pointer-events: none; opacity: 0; transform: translateY(4px); transition: opacity .2s, transform .2s; z-index: 5; }
.ad-ib:hover::after, .ad-ib:focus-visible::after { opacity: 1; transform: none; }
.ad-table tbody tr:first-child .ad-ib[data-tip]::after { bottom: auto; top: calc(100% + 8px); }
.ad-tools .ad-select { flex: none; }

/* roles explained (modal) */
.ad-modal > div.wide { max-width: 640px; }
.ad-rolelist { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.ad-rolelist li { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 14px; align-items: start; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 14.5px; line-height: 1.5; color: #2B2833; }
.ad-rolelist .ad-role { justify-self: start; }
.ad-modal .ad-x { position: absolute; top: 18px; right: 18px; width: 38px; height: 38px; border-color: #D6D3DD; background: #fff; color: var(--ink); }
.ad-modal .ad-x:hover { border-color: var(--ink); background: #fff; }

/* profile menu */
.ad-me .who { display: flex; align-items: center; gap: 12px; width: 100%; padding: 8px; border: 0; border-radius: 14px; background: none; color: #fff; text-align: left; cursor: pointer; transition: background .25s; }
.ad-me .who:hover, .ad-me .who[aria-expanded="true"] { background: rgba(255,255,255,.07); }
.ad-me .who .txt { display: none; min-width: 0; flex: 1; }
.ad-me .who .txt b, .ad-me .who .txt small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ad-me .chev { display: none; color: #9E9AAA; transition: transform .35s var(--ease); }
.ad-me .who[aria-expanded="true"] .chev { transform: rotate(180deg); }
.ad-menu { position: fixed; top: 62px; right: 12px; z-index: 60; width: 248px; padding: 8px; border-radius: 16px; background: #fff; color: var(--ink); box-shadow: 0 30px 70px -24px rgba(0,0,0,.55), 0 0 0 1px rgba(14,14,16,.06); }
.ad-menu .hd { padding: 10px 12px 12px; margin-bottom: 4px; border-bottom: 1px solid var(--line); }
.ad-menu .hd b { display: block; font-size: 14.5px; }
.ad-menu .hd small { display: block; font-size: 12.5px; color: var(--mute); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ad-menu button { display: flex; align-items: center; gap: 11px; width: 100%; padding: 10px 12px; border: 0; border-radius: 10px; background: none; font-size: 14.5px; font-weight: 700; text-align: left; cursor: pointer; transition: background .2s, color .2s; }
.ad-menu button svg { color: #6F6B7B; }
.ad-menu button:hover, .ad-menu button:focus-visible { background: var(--soft); outline: none; }
.ad-menu button[aria-current="page"] { color: var(--navy); }
.ad-menu button.out { color: #B42A31; }
.ad-menu button.out svg { color: currentColor; }
.ad-menu .warn { margin-left: auto; padding: 2px 8px; border-radius: 999px; background: #FFF1D6; color: #8A5A00; font-size: 11px; font-weight: 800; }
.ad-menu hr { margin: 6px 4px; border: 0; border-top: 1px solid var(--line); }
@media (max-width: 1099px) {
  .ad-me { position: sticky; right: -14px; flex: none; margin-left: auto; padding-left: 10px; background: linear-gradient(90deg, transparent, #0E0E10 14px); }
  .ad-me .who { padding: 4px; }
  .ad-me .who .ad-av { width: 36px; height: 36px; font-size: 13px; }
}
@media (min-width: 1100px) {
  .ad-me { margin-top: auto; padding: 14px 4px 0; border-top: 1px solid rgba(255,255,255,.1); }
  .ad-me .who .txt, .ad-me .chev { display: block; }
  .ad-me .who .txt b { font-size: 14.5px; color: #fff; }
  .ad-me .who .txt small { font-size: 12.5px; color: #9E9AAA; }
  .ad-menu { position: absolute; top: auto; right: 4px; left: 4px; bottom: calc(100% + 8px); width: auto; }
}

/* my account */
.ad-profile { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-bottom: 22px; }
.ad-profile .ad-av { width: 52px; height: 52px; font-size: 17px; }
.ad-profile > span:nth-child(2) { flex: 1; min-width: 0; }
.ad-profile b { display: block; font-family: var(--display); font-size: 19px; font-weight: 800; letter-spacing: -.02em; }
.ad-profile small { display: block; color: var(--mute); font-size: 14px; word-break: break-all; }
.row.end { display: flex; justify-content: flex-end; }
.ad-pad-dl { margin: 18px 22px 22px; grid-template-columns: 140px minmax(0, 1fr); }
.ad-pad-dl dd { margin: 0; font-size: 14.5px; }
.ad-pad-dl dd small { display: block; margin-top: 2px; color: var(--mute); font-size: 13px; }
.ad-note { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 16px; color: #2B2833; line-height: 1.5; }
.ad-access { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
@media (min-width: 800px) { .ad-access { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ad-access li { padding: 14px 16px; border-radius: 14px; background: var(--soft); font-size: 14px; color: var(--mute); }
.ad-yn { display: inline-flex; flex-direction: column; font-weight: 700; color: var(--mute); }
.ad-yn.yes { color: #B42A31; }
.ad-yn small { font-weight: 500; }
.ad-urlrow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ad-urlrow code { font-size: 12.5px; word-break: break-all; color: var(--mute); }
.ad-access li b { display: block; margin-bottom: 3px; color: var(--ink); font-size: 14.5px; }
@media (min-width: 1100px) { .ad-secgrid .span2 { grid-column: 1 / -1; } }
/* Security: the password card spans both rows on the right, so Sessions sits straight under Two-step sign-in
   (before, Sessions started below the taller password card and left a gap under Two-step). */
@media (min-width: 1100px) { .ad-secgrid:has(> .tall) { grid-template-rows: auto 1fr; } .ad-secgrid .tall { grid-row: span 2; } }
`;
