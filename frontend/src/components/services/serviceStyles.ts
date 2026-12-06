// Shared styles for the service pages (Growth Marketing, Fractional CMO, …): gm-* classes.
// Moved out of GrowthMarketing.tsx unchanged so every service page uses the same design system.
export const SERVICE_CSS = `
.gm-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.gm-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #C4323A; }
.gm-eyebrow.light { color: #FF8A8E; }
.gm .gm-h2 { margin: 0; font-size: clamp(2.5rem, 12.5vw, 3.25rem); line-height: .97; font-weight: 900; letter-spacing: -0.04em; color: inherit; }
.gm-h2 .red { color: #EC565D; }
.gm-lead { margin: 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.gm-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 56px; margin-bottom: 56px; }
.gm-head > div { flex: 1 1 560px; min-width: 0; }
.gm-head .gm-lead { flex: 0 1 460px; }
.gm-sec { padding: 80px 0; background: #fff; color: #111; }
.gm-sec.grey { background: #F2F2F3; }
.gm-sec.dark { background: #0E0E10; color: #fff; }
.gm-sec.dark .gm-lead { color: #C9C6D1; }
.gm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 10px; text-decoration: none;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 700; transition: background-color .3s, border-color .3s; }
.gm-btn.red { background: #D03C44; color: #fff; }
.gm-btn.red:hover { background: #B8323A; }
.gm-btn.ghost { color: #fff; border: 1.5px solid rgba(255,255,255,.55); background: transparent; }
.gm-btn.ghost:hover { border-color: #fff; }
.gm-btn .gm-arr { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.gm-btn:hover .gm-arr { transform: translateX(5px); }
.gm-plats { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.gm-plats span { padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(0,0,0,.16); font-size: 14px; font-weight: 600; }

/* S1 HERO: fills the viewport like the About hero, sizes scale with screen height on laptops. */
/* .gm-hero { ... background: radial-gradient(90% 70% at 85% 10%, #1C2A4A 0%, #0E0E10 60%); }  (first version: gradient only) */
.gm-hero { position: relative; isolation: isolate; overflow: hidden; color: #fff; padding: 120px 0 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column;
  background: #0E0E10; }
/* Upgrade: a real photo behind the hero (team reviewing work late), darkened so the copy stays crisp, with the
   HTML's navy glow kept on top at the upper right. */
.gm-hero-bg { position: absolute; inset: 0; z-index: -2; }
.gm-hero-bg img { width: 100%; height: 100%; object-fit: cover; object-position: center center; display: block; }
.gm-hero-shade { position: absolute; inset: 0; z-index: -1;
  background:
    radial-gradient(70% 60% at 88% 8%, rgba(28,42,74,.55) 0%, rgba(28,42,74,0) 70%),
    linear-gradient(180deg, rgba(14,14,16,.78) 0%, rgba(14,14,16,.84) 35%, rgba(14,14,16,.92) 70%, #0E0E10 100%); }
.gm-hero > .gm-wrap { width: 100%; }
.gm-hero-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; align-content: center; }
.gm-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 28px; font-size: 14px; color: #9E9AAA; }
.gm-crumbs a { color: #C9C6D1; text-decoration: none; }
.gm-crumbs a:hover { color: #fff; }
.gm .gm-h1 { margin: 0; font-size: clamp(2.25rem, 11.2vw, 2.875rem); line-height: .98; font-weight: 900; letter-spacing: -0.042em; color: #fff; text-shadow: 0 2px 30px rgba(0,0,0,.45); }
.gm-h1 .red { color: #FF6B72; }
.gm-hero-lead { margin: 26px 0 32px; max-width: 640px; font-size: 20px; line-height: 1.6; color: #F1EFF5; text-shadow: 0 1px 16px rgba(0,0,0,.6); }
.gm-crumbs { color: #D6D3E0; }
.gm-crumbs a { color: #F1EFF5; }
.gm-hero .gm-btn.ghost { background: rgba(14,14,16,.5); border-color: rgba(255,255,255,.8); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.gm-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
/* Glass card over the photo, with a coral index on each row. */
.gm-glance { margin: 0; background: rgba(14,14,16,.72); border: 1px solid rgba(255,255,255,.16); border-radius: 24px; padding: 26px;
  -webkit-backdrop-filter: blur(16px) saturate(1.2); backdrop-filter: blur(16px) saturate(1.2); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.gm-glance dl div { position: relative; padding-left: 34px !important; }
.gm-glance dl div::before { content: attr(data-n); position: absolute; left: 0; top: clamp(8px, 1.5vh, 15px); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 12px; font-weight: 800; color: #FF8A8E; }
.gm-glance-h { margin: 0 0 18px; font-size: 14px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.gm-glance dl { margin: 0; display: flex; flex-direction: column; }
.gm-glance dl div { padding: 14px 0; border-top: 1px solid #2A2A30; }
.gm-glance dt { font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #8F8C99; }
.gm-glance dd { margin: 6px 0 0; font-size: 17px; line-height: 1.45; color: #fff; }
.gm-statement { margin: 56px 0 0; padding: 40px 0; border-top: 1px solid rgba(255,255,255,.14); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 28px; line-height: 1.05; font-weight: 900; letter-spacing: -0.036em; text-transform: uppercase; color: #8F8A9C; }
.gm-statement span { color: #fff; }

/* FILM (from the previous About page), on a dark-to-white split like the HTML's feature slot */
.gm-film { background: linear-gradient(180deg, #0E0E10 0 55%, #fff 55% 100%); padding: 48px 0 0; }
.gm-film-frame { position: relative; aspect-ratio: 16 / 9; border-radius: 22px; overflow: hidden; background: #0E0E10; box-shadow: 0 40px 80px -40px rgba(0,0,0,.5); }
.gm-film-frame video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

/* FILM (moved here): white ground so the inset frame reads, then it opens to full bleed. */
.gm-reel-sec { background: #fff; padding-bottom: 0; }
.gm-reel { position: relative; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: #101010; }
.gm-reel-inner video { width: 100%; height: 100%; object-fit: cover; display: block; }

/* S2 PROBLEM */
.gm-pains { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px 20px; }
.gm-pain { border-top: 2px solid #111; padding-top: 24px; }
.gm-pn { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #C4323A; }
.gm-pain h3 { margin: 12px 0 10px; font-size: 26px; line-height: 1.1; font-weight: 900; letter-spacing: -.8px; }
.gm-pain p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; }

/* S3 INCLUDED (white card on a black band) */
.gm-band { background: #0E0E10; padding: 24px 0; }
.gm-band-card { background: #fff; color: #111; border-radius: 24px; padding: 48px 20px 32px; }
.gm-channels { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 36px; }
.gm-channels span { padding: 10px 16px; border-radius: 999px; background: #F2F2F3; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 700; font-size: 15px;
  transition: background-color .4s, color .4s; }
.gm-channels span.on { background: #0E0E10; color: #fff; }
.gm-channels em { font-style: normal; color: #C4323A; font-weight: 800; }
.gm-channels .out { background: #D03C44; color: #fff; animation: gmPulse 2.4s infinite; }
@keyframes gmPulse { 0% { box-shadow: 0 0 0 0 rgba(208,60,68,.5); } 80%, 100% { box-shadow: 0 0 0 12px rgba(208,60,68,0); } }
.gm-stack { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.gm-stack-card { background: #F2F2F3; border-radius: 22px; padding: 28px 26px; }
.gm-sn { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; color: #C4323A; }
.gm-stack-card h3 { margin: 10px 0 14px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.6px; }
.gm-stack-card ul { margin: 0; padding: 0; list-style: none; }
.gm-stack-card li { position: relative; padding: 8px 0 8px 18px; border-top: 1px solid #DEDCE3; font-size: 15px; line-height: 1.4; color: #3A3641; }
.gm-stack-card li::before { content: ""; position: absolute; left: 0; top: 15px; width: 7px; height: 7px; background: #EC565D; }

/* S3c ENGINES */
.gm-engines { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gm-engine { border-radius: 28px; padding: 32px 24px; background: #F2F2F3; display: flex; flex-direction: column; }
.gm-engine.dark { background: #0E0E10; color: #fff; }
.gm-tag { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gm-engine.dark .gm-tag { color: #FF8A8E; }
.gm-engine h3 { margin: 10px 0; font-size: 34px; line-height: 1.05; font-weight: 900; letter-spacing: -1px; }
.gm-engine > p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; }
.gm-engine.dark > p { color: #C9C6D1; }
.gm-engine ul { margin: 24px 0 0; padding: 0; list-style: none; }
.gm-engine li { display: flex; flex-direction: column; gap: 2px; padding: 12px 0; border-top: 1px solid rgba(0,0,0,.1); font-size: 16px; line-height: 1.45; }
.gm-engine.dark li { border-color: rgba(255,255,255,.14); }
.gm-engine li b { flex: none; width: 150px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; }
.gm-engine li span { color: #5A5664; }
.gm-engine.dark li span { color: #C9C6D1; }
.gm-engine.dark .gm-plats span { border-color: rgba(255,255,255,.28); }
.gm-kpi { margin: 24px 0 0; padding-top: 18px; font-size: 15px; font-weight: 600; }
.gm-kpi em { font-style: normal; color: #C4323A; font-weight: 800; }
.gm-engine.dark .gm-kpi em { color: #FF8A8E; }
.gm-engine-img { margin-top: 24px; aspect-ratio: 16 / 8; border-radius: 20px; overflow: hidden; background: #E4E2E8; }
.gm-engine.dark .gm-engine-img { background: #1A1A1E; }
/* Hover moves use the separate "translate" / "scale" properties, never "transform": GSAP animates "transform" on these
   for the scroll reveals, and a CSS transition on the same property restarted on every frame of the reveal (stutter). */
.gm-engine-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: scale 1s cubic-bezier(.16,1,.3,1); }
.gm-engine:hover .gm-engine-img img { scale: 1.04; }

/* S3d CAMPAIGNS */
.gm-camps { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.gm-camp { background: #fff; border-radius: 22px; padding: 30px; display: flex; flex-direction: column; transition: translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.gm-camp:hover { translate: 0 -4px; box-shadow: 0 24px 40px -28px rgba(0,0,0,.35); }
.gm-ct { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gm-camp h3 { margin: 10px 0; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.6px; }
.gm-camp p.gm-cb { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.gm-cfoot { margin: 0; margin-top: auto; padding-top: 18px; font-size: 14px; font-weight: 600; color: #111; }
.gm-flow { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); background: #0E0E10; border-radius: 22px; overflow: hidden; }
.gm-flow li { padding: 24px 22px; color: #fff; display: flex; flex-direction: column; gap: 6px; border-top: 1px solid #2A2A30; transition: background-color .4s; }
.gm-flow li span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.2px; color: #FF8A8E; transition: color .4s; }
.gm-flow li b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 800; }
.gm-flow li em { font-style: normal; font-size: 14px; line-height: 1.4; color: #B9B6C2; transition: color .4s; }
.gm-flow li.on { background: #D03C44; }
.gm-flow li.on span { color: #fff; }
.gm-flow li.on em { color: #FFE3E4; }

/* S3e ANALYTICS */
.gm-ana { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: center; }
.gm-ana-list { list-style: none; margin: 28px 0 0; padding: 0; }
.gm-ana-list li { display: flex; flex-direction: column; gap: 2px; padding: 14px 0; border-top: 1px solid #E4E2E8; font-size: 16px; line-height: 1.5; }
.gm-ana-list b { flex: none; width: 150px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; }
.gm-ana-list span { color: #5A5664; }
.gm-dash { margin: 0; background: #0E0E10; color: #fff; border-radius: 28px; padding: 20px; box-shadow: 0 40px 80px -40px rgba(0,0,0,.45); }
.gm-dash-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.gm-dash-top b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.gm-dash-top span { font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: #B9B6C2; border: 1px solid #3A3A42; border-radius: 999px; padding: 6px 10px; }
.gm-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.gm-kpis div { background: #1A1A1E; border-radius: 14px; padding: 16px; }
.gm-kpis small { display: block; font-size: 12px; line-height: 1.3; color: #B9B6C2; }
.gm-kpis b { display: block; margin-top: 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 30px; font-weight: 900; letter-spacing: -1px; font-variant-numeric: tabular-nums; }
.gm-kpis em { font-style: normal; font-size: 13px; font-weight: 700; color: #7FD39A; }
.gm-chbars { margin-top: 12px; background: #1A1A1E; border-radius: 14px; padding: 20px; }
.gm-chbars p { margin: 0 0 6px; font-size: 13px; color: #B9B6C2; }
.gm-chb { display: grid; grid-template-columns: 100px minmax(0, 1fr) 28px; gap: 12px; align-items: center; margin-top: 10px; font-size: 13px; }
.gm-chb i { display: block; height: 10px; border-radius: 5px; background: #5A5664; transform-origin: left; }
.gm-chb:first-of-type i { background: #EC565D; }
.gm-chb span:last-child { text-align: right; font-weight: 700; }
.gm-dash-note { margin: 14px 0 0; font-size: 12px; color: #8F8C99; }
.gm-rhythm { margin-top: 80px; display: grid; grid-template-columns: minmax(0, 1fr); border-top: 2px solid #111; }
.gm-rhythm div { padding: 24px 28px 0 0; }
.gm-rw { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gm-rhythm h3 { margin: 8px 0; font-size: 24px; font-weight: 900; letter-spacing: -.6px; }
.gm-rhythm p:not(.gm-rw) { margin: 0; font-size: 15px; line-height: 1.55; color: #5A5664; }

/* S3a RESULTS LIFT */
.gm-lift { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gm-lift-card { background: #0E0E10; color: #fff; border-radius: 26px; padding: 30px 28px; display: flex; flex-direction: column; }
.gm-lift-card h3 { margin: 8px 0 4px; font-size: 28px; font-weight: 900; letter-spacing: -.8px; }
.gm-lift-card .gm-tag { color: #FF8A8E; }
.gm-metric { margin: 0 0 22px; font-size: 15px; color: #B9B6C2; }
.gm-bar-row + .gm-bar-row { margin-top: 16px; }
.gm-bar-label { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; color: #B9B6C2; }
.gm-bar-label b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; color: #fff; font-variant-numeric: tabular-nums; }
.gm-bar-row.after .gm-bar-label b { color: #EC565D; font-size: 34px; }
.gm-bar { height: 12px; border-radius: 6px; background: #26262C; margin-top: 8px; overflow: hidden; }
.gm-bar i { display: block; height: 100%; border-radius: 6px; background: #5A5664; transform-origin: left; }
.gm-bar-row.after .gm-bar i { background: #EC565D; }
.gm-lift-card a { margin-top: auto; padding-top: 24px; color: #fff; font-weight: 600; font-size: 15px; transition: color .3s; }
.gm-lift-card a:hover { color: #FF8A8E; }
.gm-lift-note { margin: 20px 0 0; font-size: 14px; color: #5A5664; }

/* S3b CRED */
.gm-cred { background: #14305E; color: #fff; padding: 80px 0; }
.gm-cred-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.gm-cred-badge { display: inline-flex; align-items: center; gap: 12px; margin: 0; padding: 12px 20px; border: 1px solid rgba(255,255,255,.28); border-radius: 999px;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 16px; font-weight: 700; }
.gm-cred-badge i { width: 10px; height: 10px; background: #EC565D; }
.gm-cred-lead { margin: 26px 0 0; max-width: 640px; font-size: 20px; line-height: 1.6; color: #C7CFE0; }
.gm-cred-photo { margin-top: 36px; max-width: 640px; aspect-ratio: 16 / 9; border-radius: 24px; overflow: hidden; background: #1C3D73; }
.gm-cred-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gm-cred-points { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.gm-cred-points li { display: flex; gap: 22px; padding: 28px 0; border-top: 1px solid rgba(255,255,255,.16); }
.gm-cred-points li:last-child { border-bottom: 1px solid rgba(255,255,255,.16); }
.gm-cred-points span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #FF8A8E; padding-top: 6px; }
.gm-cred-points h3 { margin: 0 0 8px; font-size: 26px; font-weight: 900; letter-spacing: -.8px; }
.gm-cred-points p { margin: 0; font-size: 17px; line-height: 1.55; color: #C7CFE0; }

/* S4 STEPS */
.gm-steps { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.gm-steps li { background: #fff; border-radius: 24px; padding: 30px; display: flex; flex-direction: column; gap: 10px; min-height: 260px;
  outline: 2px solid transparent; outline-offset: 3px; transition: outline-color .4s, box-shadow .4s; }
.gm-steps li.on { outline-color: #EC565D; box-shadow: 0 24px 40px -26px rgba(208,60,68,.5); }
.gm-when { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; font-weight: 900; letter-spacing: -1.4px; color: #C9C7CF; }
.gm-stage { margin-top: auto; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gm-steps h3 { margin: 0; font-size: 26px; font-weight: 900; letter-spacing: -.8px; }
.gm-steps p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.gm-steps li.dark { background: #111; color: #fff; }
.gm-steps li.dark .gm-when { color: #EC565D; }
.gm-steps li.dark .gm-stage { color: #FF8A8E; }
.gm-steps li.dark p { color: #C9C6D1; }

/* S5 MODELS */
.gm-models { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px 20px; align-items: stretch; }
.gm-model { position: relative; background: #17171B; border: 1px solid #2A2A30; border-radius: 26px; padding: 36px 28px; display: flex; flex-direction: column; gap: 12px;
  transition: translate .35s cubic-bezier(.16,1,.3,1); }
.gm-model:hover { translate: 0 -4px; }
.gm-model.featured { background: #14305E; border-color: #2C4E86; }
.gm-badge { position: absolute; top: -14px; left: 28px; background: #D03C44; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 12px; border-radius: 999px; }
.gm-m-name { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 32px; font-weight: 900; letter-spacing: -1px; }
.gm-m-type { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #FF8A8E; }
.gm-m-desc { margin: 0; font-size: 17px; line-height: 1.55; color: #C9C6D1; }
.gm-model ul { margin: 8px 0 18px; padding: 18px 0 0; list-style: none; border-top: 1px solid rgba(255,255,255,.14); display: flex; flex-direction: column; gap: 10px; flex: 1; }
.gm-model li { position: relative; padding-left: 24px; font-size: 16px; color: #E4E1EA; }
.gm-model li::before { content: ""; position: absolute; left: 0; top: .5em; width: 10px; height: 10px; background: #EC565D; }

/* S6 COMPARISON */
.gm-cmp-wrap { overflow-x: auto; border-radius: 24px; border: 1px solid #E4E2E8; -webkit-overflow-scrolling: touch; }
.gm-cmp { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 17px; }
.gm-cmp th, .gm-cmp td { padding: 20px 24px; text-align: left; border-bottom: 1px solid #E4E2E8; }
.gm-cmp thead th { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; background: #F2F2F3; }
.gm-cmp tbody th { font-weight: 700; color: #111; width: 26%; }
.gm-cmp td { color: #5A5664; }
.gm-cmp .us { background: #111; color: #fff; font-weight: 600; }
.gm-cmp thead .us { background: #D03C44; color: #fff; }
.gm-cmp tr:last-child th, .gm-cmp tr:last-child td { border-bottom: 0; }
.gm-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* S7 PROOF */
.gm-proof { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; }
.gm-case { margin-top: 40px; background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 24px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; align-items: center; color: #fff; }
.gm-case-img { aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden; background: #26262C; }
.gm-case-img img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.gm-case .gm-tag { color: #FF8A8E; }
.gm-case h3 { margin: 8px 0 0; font-size: 36px; font-weight: 900; letter-spacing: -1.2px; }
.gm-big { margin: 8px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 72px; line-height: .9; font-weight: 900; letter-spacing: -4px; color: #EC565D; }
.gm-stat-l { margin: 10px 0 18px; font-size: 16px; line-height: 1.5; color: #C9C6D1; }
.gm-case a { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 700; color: #fff; text-decoration: underline; text-underline-offset: 5px; }
.gm-case a:hover { color: #FF8A8E; }
.gm-quote { margin: 0; background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 32px; color: #fff; }
.gm-qmark { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 110px; line-height: .6; font-weight: 900; color: #EC565D; }
.gm-quote blockquote { margin: 16px 0 28px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; line-height: 1.3; font-weight: 500; color: #E4E1EA; }
.gm-quote mark { background: none; color: #fff; font-weight: 700; box-shadow: inset 0 -.12em 0 rgba(236,86,93,.75); }
.gm-quote figcaption { display: flex; align-items: center; gap: 14px; }
.gm-face { flex: none; width: 56px; height: 56px; border-radius: 50%; overflow: hidden; background: #26262C; }
.gm-face img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gm-quote figcaption b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.gm-quote figcaption span { font-size: 15px; color: #B9B6C2; }

/* S7b TOOLS */
.gm-tools { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px 40px; }
.gm-tools h3 { margin: 0 0 14px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; }
.gm-tools .gm-plats { margin-top: 0; }
.gm-tools .gm-plats span { background: #fff; border-color: #D6D4DC; }
.gm-own { display: flex; gap: 12px; margin: 40px 0 0; padding: 22px 26px; background: #fff; border-radius: 16px; font-size: 17px; font-weight: 600; }
.gm-own span { color: #C4323A; font-weight: 900; }

/* S8 FIT */
.gm-fit { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gm-fit-col { border-radius: 24px; padding: 30px; }
.gm-fit-col.yes { background: #111; color: #fff; }
.gm-fit-col.no { background: #F2F2F3; }
.gm-fit-col h3 { margin: 0 0 18px; font-size: 28px; font-weight: 900; letter-spacing: -.8px; }
.gm-fit-col ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; }
.gm-fit-col li { position: relative; padding-left: 32px; font-size: 18px; line-height: 1.5; }
.gm-fit-col.yes li { color: #E4E1EA; }
.gm-fit-col.no li { color: #5A5664; }
.gm-fit-col.yes li::before { content: "✓"; position: absolute; left: 0; color: #EC565D; font-weight: 800; }
.gm-fit-col.no li::before { content: "–"; position: absolute; left: 4px; color: #8F8C99; font-weight: 800; }
.gm-fit-col a { color: #C4323A; font-weight: 700; }
.gm-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.gm-chips span { border: 1.5px solid #E4E2E8; border-radius: 999px; padding: 10px 18px; font-weight: 600; font-size: 15px; }

/* S10 RELATED */
.gm-related { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gm-related a { display: flex; flex-direction: column; gap: 10px; padding: 32px; border-radius: 24px; background: #F2F2F3; color: #111; text-decoration: none;
  transition: background-color .3s, color .3s, translate .35s cubic-bezier(.16,1,.3,1); }
.gm-related a:hover { background: #111; color: #fff; translate: 0 -4px; }
.gm-related span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gm-related a:hover span { color: #FF8A8E; }
.gm-related b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 32px; font-weight: 900; letter-spacing: -1px; }
.gm-related em { font-style: normal; font-size: 16px; color: #5A5664; transition: color .3s; }
.gm-related a:hover em { color: #C9C6D1; }
.gm .gm-h2.small { font-size: clamp(2rem, 8vw, 3rem); letter-spacing: -1.8px; }

@media (min-width: 641px) {
  .gm .gm-h1 { font-size: clamp(2.875rem, 7vw, 4.5rem); }
  .gm-pains, .gm-stack, .gm-camps, .gm-tools, .gm-rhythm, .gm-steps, .gm-related { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gm-flow { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gm-band { padding: 80px 0; }
  .gm-band-card { padding: 88px 56px 64px; border-radius: 32px; }
  .gm-engine { padding: 40px 36px; }
  .gm-engine li, .gm-ana-list li { flex-direction: row; gap: 12px; }
  .gm-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .gm-dash { padding: 32px; }
  .gm-chb { grid-template-columns: 130px minmax(0, 1fr) 32px; font-size: 14px; }
  .gm-case { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .gm-big { font-size: 96px; }
  .gm-quote { padding: 40px; }
  .gm-quote blockquote { font-size: 26px; }
  .gm-fit-col { padding: 36px; }
  .gm-film { padding-top: 64px; }
  .gm-film-frame { border-radius: 32px; }
}
@media (min-width: 761px) {
  .gm .gm-h2 { font-size: 84px; letter-spacing: -3.6px; }
  .gm .gm-h2.small { font-size: 48px; }
  .gm-sec, .gm-cred { padding: 120px 0; }
  .gm-hero { padding-top: 150px; }
  .gm-statement { margin-top: 96px; font-size: 44px; }
}
@media (min-width: 1001px) {
  .gm-lift, .gm-engines, .gm-fit { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gm-lift { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gm-ana { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 56px; }
  .gm-camps, .gm-tools, .gm-related, .gm-models { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gm-rhythm { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1101px) {
  .gm-pains, .gm-stack, .gm-steps { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .gm-flow { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .gm-flow li { border-top: 0; border-left: 1px solid #2A2A30; }
  .gm-flow li:first-child { border-left: 0; }
  .gm-proof { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; }
  .gm-cred-grid { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 72px; }
  .gm-steps li { min-height: 300px; }
}
/* Laptops and up: two-column hero whose sizes follow the screen height too, so it fits one screen when short or zoomed. */
@media (min-width: 1024px) {
  .gm-hero { padding-top: clamp(92px, 14vh, 150px); }
  .gm-hero-bg img { object-position: center; }
  .gm-hero-shade { background:
    radial-gradient(60% 55% at 90% 6%, rgba(28,42,74,.5) 0%, rgba(28,42,74,0) 70%),
    linear-gradient(90deg, rgba(14,14,16,.94) 0%, rgba(14,14,16,.86) 38%, rgba(14,14,16,.5) 66%, rgba(14,14,16,.6) 100%),
    linear-gradient(180deg, rgba(14,14,16,.7) 0%, rgba(14,14,16,0) 22%, rgba(14,14,16,0) 58%, rgba(14,14,16,.92) 84%, #0E0E10 100%); }
  .gm-hero-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(32px, 3.6vw, 56px); }
  .gm-crumbs { margin-bottom: clamp(10px, 2.4vh, 28px); }
  .gm-hero .gm-eyebrow { margin-bottom: clamp(8px, 1.4vh, 14px); }
  .gm .gm-h1 { font-size: min(5rem, 5.6vw, 9.4vh); }
  .gm-hero-lead { margin: clamp(12px, 2.4vh, 26px) 0 clamp(16px, 3.2vh, 32px); font-size: clamp(16px, 2.2vh, 20px); }
  .gm-hero .gm-btn { min-height: clamp(46px, 6.2vh, 56px); }
  .gm-glance { padding: clamp(16px, 2.8vh, 30px); }
  .gm-glance-h { margin-bottom: clamp(8px, 1.6vh, 18px); }
  .gm-glance dl div { padding: clamp(5px, 1.3vh, 14px) 0; }
  .gm-glance dt { font-size: clamp(11px, 1.6vh, 13px); }
  .gm-glance dd { margin-top: clamp(1px, .5vh, 6px); font-size: clamp(13.5px, 1.95vh, 17px); line-height: 1.4; }
  .gm-statement { margin-top: clamp(20px, 5.5vh, 96px); padding: clamp(14px, 3.4vh, 40px) 0; font-size: min(44px, 3.2vw, 4.4vh); }
}
@media (prefers-reduced-motion: reduce) { .gm-channels .out { animation: none; } }
`;
