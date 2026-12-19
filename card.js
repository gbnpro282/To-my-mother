@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

:root {
  --cream: #f8f2ec;
  --cream-deep: #f0e4dc;
  --paper: #fffaf5;
  --ink: #3d3331;
  --muted: #81716b;
  --rose: #bd7884;
  --rose-dark: #925563;
  --rose-pale: #efd7d7;
  --gold: #c7a36e;
  --line: rgba(91, 65, 58, .14);
  --serif: 'Playfair Display', Georgia, serif;
  --sans: 'DM Sans', Arial, sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 80px; }
body { margin: 0; background: var(--cream); color: var(--ink); font-family: var(--sans); font-size: 15px; line-height: 1.7; overflow-x: hidden; }
body.surprise-modal-open { overflow: hidden; }
button, a { -webkit-tap-highlight-color: transparent; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }
::selection { background: #e8c8cc; color: var(--ink); }
.grain { position: fixed; inset: 0; pointer-events: none; z-index: 20; opacity: .12; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E"); }
.section-wrap { width: min(1160px, calc(100% - 64px)); margin-inline: auto; }
.eyebrow { margin: 0 0 22px; color: var(--rose-dark); font-size: 10px; font-weight: 700; letter-spacing: .2em; line-height: 1.5; }

/* A gentle, sequential cascade of hearts for the final surprise. */
.heart-rain { position: fixed; inset: 0; z-index: 150; overflow: hidden; pointer-events: none; visibility: hidden; }
.heart-rain.is-active { visibility: visible; }
.falling-heart { position: absolute; top: -12vh; display: block; line-height: 1; opacity: 0; color: var(--rose); font-size: var(--size, 26px); text-shadow: 0 8px 18px rgba(160,83,105,.18); will-change: transform, opacity; animation: heart-drop var(--duration, 4.8s) cubic-bezier(.33,.02,.62,1) var(--delay, 0s) both; }
.falling-heart i { display: block; font-style: normal; animation: heart-sway 2.1s ease-in-out infinite alternate; }
.falling-heart:nth-child(4n + 1) { color: #b96d7d; }
.falling-heart:nth-child(4n + 2) { color: #d69aa6; }
.falling-heart:nth-child(4n + 3) { color: #c58b79; }
.falling-heart:nth-child(5n) { filter: drop-shadow(0 0 8px rgba(224,167,177,.35)); }
@keyframes heart-drop {
  0% { transform: translate3d(0,-10vh,0) rotate(-12deg); opacity: 0; }
  10% { opacity: .78; }
  78% { opacity: .72; }
  100% { transform: translate3d(var(--drift, 24px),112vh,0) rotate(32deg); opacity: 0; }
}
@keyframes heart-sway {
  from { transform: translate3d(-13px,0,0) rotate(-18deg) scale(.88); }
  to { transform: translate3d(13px,0,0) rotate(18deg) scale(1.08); }
}

/* Welcome screen */
.welcome-screen { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 22px; text-align: center; background: radial-gradient(ellipse at 50% 44%, #fffaf5 0%, #f7eae4 55%, #eddbd5 100%); transition: opacity .85s ease, visibility .85s ease, transform .85s ease; overflow: hidden; }
.welcome-screen.is-hidden { opacity: 0; visibility: hidden; transform: scale(1.025); pointer-events: none; }
/* Keep decorative layers from intercepting taps on the welcome button. */
.welcome-orbit, .welcome-flower { pointer-events: none; }
.welcome-screen .button { position: relative; z-index: 3; pointer-events: auto; cursor: pointer; }
.welcome-orbit { position: absolute; width: min(72vw, 620px); aspect-ratio: 1; border: 1px solid rgba(189,120,132,.18); border-radius: 50%; }
.orbit-two { width: min(92vw, 800px); border-color: rgba(199,163,110,.17); }
.welcome-flower { width: 74px; height: 74px; margin-bottom: 22px; animation: float 5s ease-in-out infinite; filter: drop-shadow(0 12px 16px rgba(160,92,108,.16)); }
.welcome-flower svg { width: 100%; height: 100%; }
.welcome-eyebrow { position: relative; margin-bottom: 10px; }
.welcome-screen h1 { position: relative; margin: 0; font: 400 clamp(52px, 10vw, 100px)/1.1 var(--serif); letter-spacing: -.045em; }
.welcome-screen h1 em, h2 em { color: var(--rose); font-weight: 400; }
.welcome-copy { position: relative; margin: 20px 0 27px; color: var(--muted); font-size: 14px; }
.welcome-note { position: relative; margin: 23px 0 0; color: #9a8881; font-size: 10px; letter-spacing: .08em; }

/* Buttons and header */
.button { display: inline-flex; min-height: 52px; align-items: center; justify-content: center; gap: 25px; padding: 0 25px; border: 0; border-radius: 2px; cursor: pointer; font-size: 11px; font-weight: 700; letter-spacing: .07em; transition: transform .25s ease, background .25s ease, box-shadow .25s ease; }
.button:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(75,45,48,.13); }
.button:focus-visible, a:focus-visible, .envelope:focus-visible, .modal-close:focus-visible { outline: 3px solid #ba7b86; outline-offset: 4px; }
.button-dark { background: var(--ink); color: #fff9f4; }
.button-dark:hover { background: #60484a; }
.button-rose { background: var(--rose-dark); color: white; }
.button-rose:hover { background: #794653; }
.site-header { height: 82px; width: min(1320px, calc(100% - 64px)); margin: auto; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); }
.wordmark { display: inline-flex; align-items: center; gap: 9px; font-size: 11px; font-weight: 700; letter-spacing: .19em; }
.wordmark-mark { display: grid; width: 28px; height: 28px; place-items: center; border: 1px solid var(--rose); border-radius: 50%; color: var(--rose-dark); font: italic 17px var(--serif); letter-spacing: 0; }
.header-note, .header-link { color: var(--muted); font-size: 9px; font-weight: 600; letter-spacing: .16em; }
.header-link { color: var(--rose-dark); }
.header-link span { margin-left: 8px; }

/* Hero */
.hero { position: relative; min-height: 670px; display: grid; grid-template-columns: 1fr .9fr; align-items: center; gap: 40px; padding-top: 64px; padding-bottom: 92px; }
.hero-copy { position: relative; z-index: 2; padding: 0 0 18px 4%; }
.eyebrow-line { display: inline-block; width: 23px; height: 1px; margin: 0 10px 3px 0; background: var(--rose); }
.eyebrow-dot { padding: 0 8px; color: var(--gold); }
.hero h2 { margin: 0; font: 400 clamp(55px, 6.6vw, 88px)/1.12 var(--serif); letter-spacing: -.055em; }
.hero-description { max-width: 410px; margin: 25px 0 27px; color: var(--muted); font-size: 13px; line-height: 1.9; }
.hero-art { position: relative; display: grid; place-items: center; min-height: 510px; }
.art-frame { position: relative; width: min(100%, 465px); aspect-ratio: .82; display: grid; place-items: center; overflow: hidden; background: linear-gradient(145deg, #f2dfd8, #ead3cb 55%, #e7d6c9); border-radius: 48% 48% 3px 3px; box-shadow: 0 28px 70px rgba(107,69,63,.1); }
.art-frame::before { content: ''; position: absolute; inset: 17px; border: 1px solid rgba(255,250,244,.7); border-radius: 48% 48% 1px 1px; }
.art-sun { position: absolute; top: 55px; width: 260px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgba(255,248,226,.86), rgba(255,248,226,.05) 70%); }
.bouquet { position: relative; z-index: 1; width: 108%; max-height: 100%; transform-origin: 50% 76%; filter: drop-shadow(0 15px 18px rgba(89,57,51,.08)); animation: bouquet-sway 8s ease-in-out infinite; }
.art-caption { position: absolute; z-index: 2; bottom: 37px; color: #8b6663; font: italic 17px var(--serif); letter-spacing: .02em; }
.art-caption i { padding-left: 8px; color: #fff4e9; font-style: normal; }
.floating-star { position: absolute; color: var(--gold); }
.star-a { top: 10%; right: 5%; font-size: 28px; animation: twinkle 3.5s ease-in-out infinite; }
.star-b { left: 0; top: 33%; font-size: 38px; color: var(--rose); animation: float 6s ease-in-out infinite; }
.star-c { right: 3%; bottom: 15%; font: 50px var(--serif); }
.hero-bottom { position: absolute; right: 0; bottom: 28px; left: 0; display: flex; justify-content: space-between; color: #9a8b84; font-size: 8px; font-weight: 700; letter-spacing: .17em; }

/* Gratitude cards */
.gratitude { padding-top: 120px; padding-bottom: 145px; }
.section-heading { max-width: 620px; margin: 0 auto 62px; text-align: center; }
.section-heading h2, .letter-side h2, .card-copy h2 { margin: 0; font: 400 clamp(39px, 5vw, 58px)/1.2 var(--serif); letter-spacing: -.035em; }
.section-intro { max-width: 480px; margin: 20px auto 0; color: var(--muted); font-size: 13px; }
.gratitude-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; align-items: start; }
.gratitude-card { position: relative; min-height: 265px; padding: 34px 30px 30px; border: 1px solid rgba(143,105,96,.17); background: rgba(255,250,245,.58); transition: transform .35s ease, box-shadow .35s ease; }
.gratitude-card { transition: transform .65s cubic-bezier(.2,.8,.2,1), box-shadow .65s ease, background .65s ease; }
.gratitude-card:nth-child(2) { transition-delay: .06s; }
.gratitude-card:nth-child(3) { transition-delay: .12s; }
.gratitude-card:hover { transform: translateY(-8px); box-shadow: 0 22px 48px rgba(94,63,57,.10); }
.card-offset { margin-top: 35px; background: #f1e3dc; }
.card-number { position: absolute; top: 26px; right: 27px; color: #b29a89; font-size: 9px; letter-spacing: .1em; }
.card-icon { display: block; margin-bottom: 29px; color: var(--rose); font: 31px var(--serif); }
.gratitude-card h3 { max-width: 220px; margin: 0 0 12px; font: 400 23px/1.25 var(--serif); }
.gratitude-card p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.8; }

/* Two-step surprise: open the panel first, then tap the envelope to reveal the letter. */
.final-message { position: relative; padding-top: 145px; padding-bottom: 110px; text-align: center; }
.final-message h2 { margin: 0; font: 400 clamp(48px, 6.5vw, 76px)/1.12 var(--serif); letter-spacing: -.045em; }
.final-copy { max-width: 445px; margin: 24px auto 29px; color: var(--muted); font-size: 13px; }
.final-decoration { position: absolute; top: 95px; right: 15%; left: 15%; display: flex; align-items: center; justify-content: space-between; color: #d6b4a8; opacity: .75; animation: ornament-drift 7s ease-in-out infinite; }
.final-decoration span:nth-child(1) { font-size: 24px; }.final-decoration span:nth-child(2) { font-size: 13px; }.final-decoration span:nth-child(3) { font-size: 19px; }

.surprise-overlay { position: fixed; inset: 0; z-index: 130; display: flex; align-items: center; justify-content: center; padding: 22px; background: rgba(52,38,36,.48); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .55s ease, visibility .55s ease; }
.surprise-overlay.is-open { opacity: 1; visibility: visible; pointer-events: auto; }
.surprise-panel { position: relative; width: min(760px, 100%); max-height: min(92vh, 940px); overflow-y: auto; overscroll-behavior: contain; padding: 52px clamp(20px,5vw,56px) 32px; border: 1px solid rgba(255,255,255,.72); border-radius: 7px; background: radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.95), transparent 54%), linear-gradient(145deg,#fffaf5,#f2e4dc); box-shadow: 0 34px 100px rgba(42,27,26,.24); transform: translateY(26px) scale(.975); transition: transform .7s cubic-bezier(.19,1,.22,1); }
.surprise-overlay.is-open .surprise-panel { transform: translateY(0) scale(1); }
.surprise-close { position: absolute; z-index: 20; top: 15px; right: 17px; display: grid; width: 35px; height: 35px; place-items: center; border: 1px solid rgba(146,85,99,.22); border-radius: 50%; background: rgba(255,255,255,.68); color: var(--rose-dark); font: 24px/1 var(--sans); cursor: pointer; transition: background .25s ease, transform .25s ease; }
.surprise-close:hover { background: #fff; transform: rotate(90deg); }
.surprise-close:focus-visible, .surprise-envelope:focus-visible, .surprise-paper-scroll:focus-visible { outline: 3px solid #ba7b86; outline-offset: 5px; }
.surprise-panel-heading { max-height: 190px; margin: 0 auto 6px; overflow: hidden; text-align: center; opacity: 1; transform: translateY(0); transition: max-height .75s cubic-bezier(.2,.8,.2,1), opacity .5s ease, transform .65s ease, margin .65s ease; }
.surprise-panel-kicker { margin: 0 0 13px; color: var(--rose-dark); font-size: 9px; font-weight: 700; letter-spacing: .22em; }
.surprise-panel-heading h3 { margin: 0; color: var(--ink); font: 400 clamp(31px,5vw,43px)/1.18 var(--serif); letter-spacing: -.035em; }
.surprise-panel-heading h3 em { color: var(--rose-dark); font-weight: 400; }
.surprise-panel-heading > p:last-child { margin: 13px 0 0; color: var(--muted); font-size: 11px; }
.surprise-panel.is-letter-open .surprise-panel-heading { max-height: 0; margin-bottom: 0; opacity: 0; transform: translateY(-12px); pointer-events: none; }

.surprise-scene { position: relative; width: min(100%, 650px); min-height: 270px; margin: 0 auto; perspective: 1400px; transform-style: preserve-3d; transition: min-height .9s cubic-bezier(.2,.8,.2,1); }
.surprise-envelope { position: absolute; z-index: 5; left: 50%; bottom: 26px; display: block; width: min(78%, 370px); height: 184px; padding: 0; border: 0; border-radius: 4px; background: transparent; cursor: pointer; transform: translateX(-50%); filter: drop-shadow(0 22px 23px rgba(87,57,52,.17)); animation: none; transition: opacity .65s ease, transform .85s cubic-bezier(.2,.8,.2,1), filter .35s ease; }
.surprise-envelope:hover { filter: drop-shadow(0 27px 27px rgba(87,57,52,.22)); }
.surprise-envelope-back { animation: envelope-glow 4.8s ease-in-out infinite; }
.surprise-envelope-back { position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(145deg,#e9cfc4,#cfa79f); }
.surprise-envelope-flap { position: absolute; z-index: 3; inset: 0; border-radius: 3px; background: linear-gradient(145deg,#f8eae1,#e6c9bf); clip-path: polygon(0 0,100% 0,50% 68%); transform-origin: 50% 0; transform: rotateX(0); backface-visibility: hidden; transition: transform .9s cubic-bezier(.2,.8,.2,1), opacity .55s ease; }
.surprise-envelope-front { position: absolute; z-index: 5; inset: 0; border-radius: 0 0 4px 4px; background: linear-gradient(135deg,#f0dfd6,#dcb9af); clip-path: polygon(0 37%,50% 100%,100% 37%,100% 100%,0 100%); transition: opacity .55s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.surprise-envelope-seal { position: absolute; z-index: 6; top: 55%; left: 50%; display: grid; width: 44px; height: 44px; place-items: center; border: 1px solid rgba(255,255,255,.55); border-radius: 50%; background: #a96272; color: #fff8f2; font: 24px var(--serif); transform: translate(-50%,-50%); box-shadow: 0 5px 14px rgba(118,70,78,.18); transition: opacity .35s ease, transform .55s cubic-bezier(.2,.8,.2,1); }
.surprise-paper { position: absolute; z-index: 2; top: 104px; left: 50%; width: min(78%, 555px); height: 310px; min-height: 0; overflow: hidden; opacity: 0; border: 1px solid rgba(177,137,124,.26); border-radius: 3px; background: linear-gradient(135deg,#fffefa 0%,#fff9f2 62%,#f9ece5 100%); box-shadow: 0 8px 28px rgba(82,57,51,.12); transform: translateX(-50%) translateY(84px) rotateX(-10deg) scale(.91); transform-origin: 50% 100%; transition: top .88s cubic-bezier(.19,1,.22,1), width .78s .68s cubic-bezier(.19,1,.22,1), height .78s .68s cubic-bezier(.19,1,.22,1), min-height .78s .68s cubic-bezier(.19,1,.22,1), transform .9s cubic-bezier(.19,1,.22,1), opacity .45s ease, box-shadow .8s ease; }
.surprise-paper::before { content: ''; position: absolute; z-index: 3; inset: 13px; border: 1px solid rgba(190,143,131,.25); pointer-events: none; }
.surprise-paper-scroll { position: relative; z-index: 1; width: 100%; height: 100%; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: rgba(189,120,132,.35) transparent; }
.surprise-paper-inner { position: relative; min-height: 100%; padding: 52px clamp(25px,6vw,65px) 38px; text-align: left; }
.surprise-paper-eyebrow { margin: 0 0 27px; color: #a17c72; font-size: 9px; font-weight: 700; letter-spacing: .22em; text-align: center; }
.surprise-paper-flower { position: absolute; top: 42px; right: clamp(30px,6vw,62px); color: #dbaab0; font-size: 27px; opacity: .8; }
.surprise-letter-copy { max-width: 560px; margin: 0 auto; color: #66544f; font: 15px/2.0 var(--serif); }
.surprise-letter-copy p { margin: 0 0 17px; }
.surprise-line { opacity: 0; transform: translate3d(0,17px,0); }
.surprise-scene.is-letter-open .surprise-line { animation: letter-ink .95s cubic-bezier(.2,.75,.25,1) forwards; animation-delay: calc(.12s + var(--line-order,0) * .62s); }
.surprise-signoff { padding-top: 2px; color: #985967; font-size: 20px; }
.surprise-paper-signature { margin-top: 24px; color: #9a8178; font: italic 12px/1.7 var(--serif); text-align: right; opacity: 0; transform: translateY(12px); }
.surprise-scene.is-letter-open .surprise-paper-signature { animation: letter-ink .8s 2.75s cubic-bezier(.2,.75,.25,1) forwards; }
.surprise-paper-signature strong { color: #624f49; font-size: 14px; font-weight: 500; }
.surprise-paper-ornament { margin-top: 22px; color: #c6a276; font: 19px var(--serif); text-align: center; opacity: 0; }
.surprise-scene.is-letter-open .surprise-paper-ornament { animation: letter-ink .8s 3.15s ease forwards; }
.surprise-scene.is-opening { min-height: 390px; }
.surprise-scene.is-opening .surprise-envelope-flap { transform: rotateX(-180deg); opacity: .5; }
.surprise-scene.is-opening .surprise-envelope-seal { opacity: 0; transform: translate(-50%,-50%) scale(.55) rotate(-18deg); }
.surprise-scene.is-opening .surprise-paper { top: 7px; z-index: 7; height: 350px; opacity: 1; transform: translateX(-50%) translateY(0) rotateX(0) scale(.97); box-shadow: 0 20px 50px rgba(83,55,51,.17); }
.surprise-scene.is-letter-open { min-height: 590px; }
.surprise-scene.is-letter-open .surprise-envelope { opacity: 0; transform: translateX(-50%) translateY(125px) scale(.92); pointer-events: none; animation: none; }
.surprise-scene.is-letter-open .surprise-paper { top: 0; z-index: 8; width: min(100%, 620px); height: min(560px, calc(92vh - 190px)); min-height: 440px; opacity: 1; transform: translateX(-50%) translateY(0) rotateX(0) scale(1); box-shadow: 0 30px 75px rgba(83,55,51,.19); }
.surprise-hint { margin: 10px 0 0; color: #9b7775; font: italic 13px var(--serif); text-align: center; transition: opacity .35s ease, transform .35s ease; }
.surprise-panel.is-letter-open .surprise-hint { opacity: 0; transform: translateY(-8px); height: 0; margin: 0; overflow: hidden; }
.surprise-note { margin: 14px 0 0; color: var(--rose-dark); font: italic 16px var(--serif); text-align: center; opacity: 0; transform: translateY(10px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1); }
.surprise-note.is-visible { opacity: 1; transform: translateY(0); }
.button:disabled { cursor: default; }
.button:disabled:hover { transform: none; box-shadow: none; }
@keyframes letter-ink { to { opacity: 1; transform: translate3d(0,0,0); } }
@keyframes envelope-glow { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.055); } }
@keyframes bouquet-sway { 0%,100% { transform: rotate(-1.1deg) translateY(0); } 50% { transform: rotate(1.1deg) translateY(-5px); } }
@keyframes ornament-drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }

/* Saveable greeting card */
.card-section { padding: 112px 0; background: #eee0d9; }
.card-section-inner { display: grid; grid-template-columns: 1fr .8fr; align-items: center; gap: 90px; }
.card-copy { padding-left: 5%; }
.card-copy > p:not(.eyebrow) { max-width: 430px; margin: 22px 0; color: var(--muted); font-size: 13px; line-height: 1.9; }
.export-details { display: flex; align-items: center; gap: 13px; margin: 28px 0 25px; }
.detail-icon { display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid rgba(146,85,99,.35); border-radius: 50%; color: var(--rose-dark); font-size: 21px; }
.export-details strong, .export-details small { display: block; }
.export-details strong { color: var(--ink); font-size: 11px; letter-spacing: .04em; }
.export-details small { margin-top: 2px; color: #927f77; font-size: 10px; }
.save-button { min-width: 225px; }
.download-icon { font-size: 18px; }
.save-status { min-height: 18px; margin: 12px 0 0 !important; color: #8a716d !important; font-size: 10px !important; }
.card-preview-wrap { display: flex; flex-direction: column; align-items: center; }
.card-preview { position: relative; width: min(100%, 360px); aspect-ratio: 9/16; overflow: hidden; padding: 13px; background: linear-gradient(145deg, #fffaf5, #f3e4dc); box-shadow: 0 24px 55px rgba(91,60,54,.17); }
.card-preview::before { content: ''; position: absolute; inset: 13px; border: 1px solid #c9a779; opacity: .75; pointer-events: none; }
.card-preview::after { content: ''; position: absolute; inset: 21px; border: 1px solid rgba(201,167,121,.38); pointer-events: none; }
.preview-inner { position: relative; z-index: 2; display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: flex-start; padding: 30px 25px 23px; text-align: center; }
.preview-overline { color: #987d71; font-size: 8px; font-weight: 700; letter-spacing: .16em; }
.preview-small-title { margin-top: 34px; color: #8e5b64; font-size: 14px; font-weight: 700; letter-spacing: .25em; }
.preview-main-title { margin-top: 0; color: #bd7884; font: 400 clamp(43px, 7vw, 59px)/1.18 var(--serif); }
.preview-divider { display: flex; width: 78%; align-items: center; gap: 8px; margin: 12px 0 17px; color: #c5a16e; font-size: 14px; }
.preview-divider i { height: 1px; flex: 1; background: #c9a779; opacity: .7; }
.preview-for { color: #826d65; font: italic 18px var(--serif); }
.preview-name { margin-top: 2px; color: #9b5d69; font: 500 23px var(--serif); }
.preview-message, .preview-wish { display: block; width: 100%; max-width: 285px; color: #66534e; font: 10.5px/1.58 var(--serif); text-align: left; }
.preview-message { margin-top: 17px; }
.preview-wish { margin-top: 10px; }
.preview-love { margin-top: 16px; color: #a45f6e; font: italic 20px var(--serif); }
.preview-signature { margin-top: 17px; color: #89766d; font: italic 12px/1.45 var(--serif); }
.preview-signature b { color: #69544f; font-size: 15px; font-weight: 500; }
.preview-bottom-mark { margin-top: auto; color: #92796d; font-size: 6.5px; font-weight: 700; letter-spacing: .16em; }
.preview-flower { position: absolute; z-index: 1; color: #d69aa1; line-height: 1; opacity: .75; }
.flower-top-left { top: 26px; left: 27px; font-size: 50px; transform: rotate(-20deg); }
.flower-bottom-right { right: 25px; bottom: 27px; font-size: 62px; transform: rotate(18deg); }
.preview-caption { display: flex; width: min(100%, 360px); justify-content: space-between; margin: 14px 0 0; color: #907970; font-size: 8px; font-weight: 700; letter-spacing: .16em; }
.preview-caption span { color: var(--rose-dark); }

/* Footer and motion */
.site-footer { min-height: 100px; width: min(1320px, calc(100% - 64px)); margin: auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; border-top: 1px solid var(--line); }
.footer-wordmark { font-size: 9px; }
.site-footer p, .back-top { color: #99867e; font-size: 10px; }
.back-top { color: var(--rose-dark); font-weight: 700; }
.reveal { opacity: 0; transform: translate3d(0,26px,0); transition: opacity 1s ease, transform 1.15s cubic-bezier(.19,1,.22,1); }
.reveal.is-visible { opacity: 1; transform: translate3d(0,0,0); }
.hero-art.reveal { transition-delay: .12s; }
.gratitude-card:nth-child(2).reveal { transition-delay: .1s; }
.gratitude-card:nth-child(3).reveal { transition-delay: .2s; }
@keyframes float { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-10px) rotate(3deg); } }
@keyframes twinkle { 0%,100% { opacity: .45; transform: scale(.9) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(14deg); } }

@media (max-width: 800px) {
  .section-wrap, .site-header, .site-footer { width: min(100% - 40px, 600px); }
  .site-header { height: 70px; }
  .header-note { display: none; }
  .hero { min-height: auto; grid-template-columns: 1fr; gap: 8px; padding-top: 75px; padding-bottom: 78px; }
  .hero-copy { padding-left: 0; }
  .hero h2 { font-size: clamp(58px, 13vw, 82px); }
  .hero-art { min-height: 420px; margin-top: 10px; }
  .art-frame { width: min(82%, 390px); }
  .hero-bottom { bottom: 24px; }
  .gratitude { padding-top: 85px; padding-bottom: 90px; }
  .gratitude-grid { grid-template-columns: 1fr; gap: 13px; }
  .gratitude-card { min-height: 215px; padding: 28px; }
  .card-offset { margin-top: 0; }
  .card-icon { margin-bottom: 18px; }
  .final-message { padding-top: 110px; padding-bottom: 95px; }
  .surprise-panel { max-height: 92vh; padding: 48px 24px 26px; }
  .surprise-scene.is-letter-open { min-height: 590px; }
  .surprise-scene.is-letter-open .surprise-paper { height: min(550px, calc(92vh - 190px)); }
  .surprise-paper-inner { padding: 55px 29px 35px; }
  .surprise-letter-copy { font-size: 14px; line-height: 1.9; }
  .final-decoration { top: 64px; right: 4%; left: 4%; }
  .card-section { padding: 85px 0; }
  .card-section-inner { grid-template-columns: 1fr; gap: 55px; }
  .card-copy { padding-left: 0; text-align: center; }
  .card-copy > p:not(.eyebrow) { margin-inline: auto; }
  .export-details { justify-content: center; }
  .site-footer { flex-wrap: wrap; justify-content: center; padding: 24px 0; text-align: center; }
  .site-footer p { order: 3; width: 100%; margin: 0; }
}
@media (max-width: 420px) {
  .section-wrap, .site-header, .site-footer { width: calc(100% - 32px); }
  .hero { padding-top: 58px; }
  .hero-description { font-size: 12px; }
  .hero-art { min-height: 360px; }
  .art-caption { bottom: 29px; font-size: 15px; }
  .hero-bottom { font-size: 7px; }
  .section-heading { margin-bottom: 42px; }
  .surprise-overlay { padding: 12px; }
  .surprise-panel { max-height: 94vh; padding: 48px 16px 22px; }
  .surprise-panel-heading h3 { font-size: 33px; }
  .surprise-scene { min-height: 245px; }
  .surprise-envelope { width: min(86%, 340px); height: 168px; }
  .surprise-scene.is-opening { min-height: 365px; }
  .surprise-scene.is-letter-open { min-height: 570px; }
  .surprise-scene.is-letter-open .surprise-paper { height: min(535px, calc(94vh - 165px)); min-height: 420px; }
  .surprise-paper-inner { padding: 52px 25px 30px; }
  .surprise-paper-eyebrow { margin-bottom: 22px; font-size: 8px; }
  .surprise-letter-copy { font-size: 13px; line-height: 1.85; }
  .surprise-line { transform: translate3d(0,12px,0); }
  .surprise-signoff { font-size: 19px; }
  .card-preview { width: min(82vw, 300px); }
}
@media (max-width: 420px) {
  .card-preview { width: min(88vw, 340px); }
  .preview-inner { padding: 27px 22px 20px; }
  .preview-small-title { margin-top: 29px; }
  .preview-divider { margin: 10px 0 14px; }
  .preview-message, .preview-wish { font-size: 10px; line-height: 1.52; }
  .preview-message { margin-top: 13px; }
  .preview-wish { margin-top: 8px; }
  .preview-love { margin-top: 12px; font-size: 19px; }
  .preview-signature { margin-top: 13px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
  .reveal { opacity: 1; transform: none; }
  .falling-heart, .falling-heart i { animation-duration: .01ms !important; }
  .bouquet, .final-decoration, .welcome-flower { animation: none !important; }
  .surprise-panel, .surprise-overlay, .surprise-scene, .surprise-paper, .surprise-envelope, .surprise-envelope-flap, .surprise-envelope-front, .surprise-envelope-seal { transition-duration: .01ms !important; }
  .surprise-line, .surprise-paper-signature, .surprise-paper-ornament { opacity: 1; transform: none; animation: none !important; }
  .surprise-envelope, .surprise-envelope-back { animation: none !important; }
}


/* MOMENT motion polish — soft, tactile interactions with a slower editorial rhythm. */
:root {
  --ease-silk: cubic-bezier(.22, 1, .36, 1);
  --ease-spring: cubic-bezier(.2, 1.35, .35, 1);
}

/* Buttons feel responsive without becoming loud. */
.button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 4px;
  transform: translateZ(0);
  transition:
    transform .48s var(--ease-silk),
    background-color .35s ease,
    box-shadow .48s var(--ease-silk),
    letter-spacing .4s ease;
}
.button::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: -40% auto -40% -45%;
  width: 34%;
  background: linear-gradient(105deg, transparent, rgba(255,255,255,.28), transparent);
  transform: translateX(-160%) skewX(-18deg);
  transition: transform .9s var(--ease-silk);
  pointer-events: none;
}
.button::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255,255,255,.0);
  border-radius: inherit;
  pointer-events: none;
  transition: inset .4s var(--ease-silk), border-color .4s ease;
}
.button:hover {
  transform: translateY(-4px) scale(1.018);
  box-shadow: 0 15px 32px rgba(75,45,48,.16);
  letter-spacing: .095em;
}
.button:hover::before { transform: translateX(480%) skewX(-18deg); }
.button:hover::after { inset: 4px; border-color: rgba(255,255,255,.2); }
.button:active {
  transform: translateY(-1px) scale(.975);
  transition-duration: .12s;
  box-shadow: 0 5px 12px rgba(75,45,48,.13);
}
.button:active::after { inset: 0; border-color: rgba(255,255,255,.35); }
.button span { display: inline-block; transition: transform .45s var(--ease-spring); }
.button:hover span { transform: translate(3px,-2px) rotate(7deg); }
.button-rose:hover span { animation: button-heart-beat .85s ease-in-out infinite; }
.button:focus-visible, a:focus-visible, .surprise-close:focus-visible,
.surprise-envelope:focus-visible, .surprise-paper-scroll:focus-visible {
  outline: 3px solid rgba(186,123,134,.72);
  outline-offset: 5px;
}
@keyframes button-heart-beat {
  0%,100% { transform: scale(1) rotate(0); }
  35% { transform: scale(1.28) rotate(-8deg); }
  65% { transform: scale(1.12) rotate(7deg); }
}

/* Navigation details and small interactive flourishes. */
.header-link, .back-top { position: relative; transition: color .3s ease, transform .35s var(--ease-silk); }
.header-link::after, .back-top::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: -5px;
  left: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform .45s var(--ease-silk);
}
.header-link:hover, .back-top:hover { color: var(--rose); transform: translateY(-2px); }
.header-link:hover::after, .back-top:hover::after { transform: scaleX(1); transform-origin: left; }
.wordmark-mark { transition: background .35s ease, color .35s ease, transform .55s var(--ease-spring); }
.wordmark:hover .wordmark-mark { transform: rotate(-14deg) scale(1.12); background: rgba(189,120,132,.1); }

/* Cards lift gently; their symbols move independently for a more crafted feel. */
.gratitude-card {
  transform: translateY(0) rotate(0);
  transform-origin: 50% 80%;
  transition: transform .72s var(--ease-silk), box-shadow .72s ease, background .55s ease, border-color .55s ease;
}
.gratitude-card:hover {
  transform: translateY(-10px) rotate(-.45deg);
  border-color: rgba(189,120,132,.3);
  box-shadow: 0 25px 55px rgba(94,63,57,.13);
  background: rgba(255,252,248,.88);
}
.gratitude-card:nth-child(2):hover { transform: translateY(-10px) rotate(.45deg); }
.card-icon { transform-origin: 50% 70%; transition: color .4s ease, transform .65s var(--ease-spring); }
.gratitude-card:hover .card-icon { color: #c16f83; transform: translateY(-5px) rotate(12deg) scale(1.13); }
.card-preview { transform: translateY(0); transition: transform .65s var(--ease-silk), box-shadow .65s ease; backface-visibility: visible; }
.card-preview:hover { transform: translateY(-5px); box-shadow: 0 30px 65px rgba(91,60,54,.2); }
.detail-icon { transition: transform .6s var(--ease-spring), background .35s ease, color .35s ease; }
.export-details:hover .detail-icon { transform: rotate(12deg) scale(1.12); background: rgba(255,255,255,.45); color: var(--rose); }
.download-icon { display: inline-block; transition: transform .45s var(--ease-spring); }
.save-button:hover .download-icon { transform: translateY(4px); animation: download-nudge .8s ease-in-out infinite; }
@keyframes download-nudge { 0%,100% { transform: translateY(1px); } 50% { transform: translateY(6px); } }

/* The surprise panel arrives with a soft spring and layered light. */
.surprise-overlay {
  transition: opacity .72s ease, visibility .72s ease, backdrop-filter .72s ease;
}
.surprise-panel {
  transform: translateY(38px) scale(.94) rotateX(3deg);
  transform-origin: 50% 70%;
  transition: transform .95s var(--ease-silk), box-shadow .7s ease;
  box-shadow: 0 34px 100px rgba(42,27,26,.18);
}
.surprise-overlay.is-open .surprise-panel {
  transform: translateY(0) scale(1) rotateX(0);
  animation: panel-arrive 1s var(--ease-silk) both;
}
@keyframes panel-arrive {
  0% { filter: blur(5px); }
  72% { filter: blur(0); }
  100% { filter: blur(0); }
}
.surprise-close {
  transition: background .35s ease, color .35s ease, transform .65s var(--ease-spring), box-shadow .4s ease;
}
.surprise-close:hover {
  background: #fff;
  color: #7f4656;
  transform: rotate(90deg) scale(1.12);
  box-shadow: 0 7px 19px rgba(146,85,99,.16);
}
.surprise-panel-heading .surprise-panel-kicker,
.surprise-panel-heading h3,
.surprise-panel-heading > p:last-child { animation: heading-settle .8s var(--ease-silk) both; }
.surprise-panel-heading h3 { animation-delay: .08s; }
.surprise-panel-heading > p:last-child { animation-delay: .16s; }
@keyframes heading-settle {
  from { opacity: 0; transform: translateY(13px); filter: blur(3px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

/* Envelope: a gentle idle float, tactile hover, then a dimensional opening. */
.surprise-envelope {
  transform: translateX(-50%) translateY(0);
  transform-origin: 50% 80%;
  transition: opacity .85s ease, transform .9s var(--ease-silk), filter .55s ease;
  animation: envelope-float 4.8s ease-in-out infinite;
  filter: drop-shadow(0 18px 20px rgba(87,57,52,.15));
  -webkit-appearance: none;
  appearance: none;
}
.surprise-envelope:hover {
  transform: translateX(-50%) translateY(-9px) scale(1.035);
  filter: drop-shadow(0 29px 27px rgba(87,57,52,.23));
}
.surprise-envelope:active { transform: translateX(-50%) translateY(-2px) scale(.975); }
.surprise-envelope-back {
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 13px 25px rgba(123,80,73,.08);
  background: linear-gradient(145deg,#f0d9cf 0%,#d8b4aa 100%);
}
.surprise-envelope-flap {
  transform-origin: 50% 1%;
  transition: transform 1.18s cubic-bezier(.22,.82,.19,1), opacity .7s ease;
  filter: drop-shadow(0 3px 2px rgba(120,77,74,.08));
}
.surprise-envelope-front {
  transition: opacity .75s ease, transform .9s var(--ease-silk), filter .6s ease;
}
.surprise-envelope-seal {
  animation: seal-pulse 3s ease-in-out infinite;
  box-shadow: 0 6px 16px rgba(118,70,78,.2), inset 0 1px 2px rgba(255,255,255,.26);
  transition: opacity .5s ease, transform .75s var(--ease-spring), box-shadow .4s ease;
}
.surprise-envelope:hover .surprise-envelope-seal {
  box-shadow: 0 8px 20px rgba(118,70,78,.28), 0 0 0 7px rgba(255,255,255,.13);
}
@keyframes envelope-float {
  0%,100% { margin-bottom: 0; }
  50% { margin-bottom: 8px; }
}
@keyframes seal-pulse {
  0%,100% { box-shadow: 0 6px 16px rgba(118,70,78,.2), 0 0 0 0 rgba(169,98,114,0); }
  50% { box-shadow: 0 7px 19px rgba(118,70,78,.24), 0 0 0 7px rgba(169,98,114,.08); }
}

/* Letter opening is a sequence, not one abrupt size change. */
.surprise-scene { transition: min-height 1.15s var(--ease-silk); }
.surprise-scene.is-opening .surprise-envelope { animation: envelope-open-wobble .85s .05s var(--ease-silk) both; }
.surprise-scene.is-opening .surprise-envelope-flap {
  transform: rotateX(-180deg);
  opacity: .32;
}
.surprise-scene.is-opening .surprise-envelope-seal {
  opacity: 0;
  transform: translate(-50%,-50%) scale(.25) rotate(28deg);
  animation: seal-release .62s var(--ease-spring) both;
}
.surprise-scene.is-opening .surprise-paper {
  animation: paper-emerge 1.3s var(--ease-silk) both;
  top: 7px;
  z-index: 7;
  height: 350px;
  opacity: 1;
  box-shadow: 0 20px 50px rgba(83,55,51,.17);
}
.surprise-scene.is-unfolding .surprise-paper {
  border-radius: 2px;
  box-shadow: 0 25px 62px rgba(83,55,51,.17);
}
.surprise-scene.is-letter-open .surprise-paper {
  animation: none;
  top: 0;
  z-index: 8;
  width: min(100%, 620px);
  height: min(560px, calc(92vh - 190px));
  min-height: 440px;
  opacity: 1;
  transform: translateX(-50%) translateY(0) rotateX(0) scale(1);
  transition:
    top 1.05s .02s var(--ease-silk),
    width 1.12s .04s var(--ease-silk),
    height 1.12s .04s var(--ease-silk),
    min-height 1.12s .04s var(--ease-silk),
    transform 1.08s .02s var(--ease-spring),
    box-shadow .9s ease;
  box-shadow: 0 30px 75px rgba(83,55,51,.19);
}
.surprise-scene.is-letter-open .surprise-envelope {
  opacity: 0;
  transform: translateX(-50%) translateY(145px) scale(.82) rotate(4deg);
  pointer-events: none;
  animation: none;
}
.surprise-scene.is-opening .surprise-envelope-front { filter: brightness(1.015); }
@keyframes envelope-open-wobble {
  0% { transform: translateX(-50%) translateY(0) rotate(0); }
  22% { transform: translateX(-50%) translateY(-5px) rotate(-1.5deg); }
  48% { transform: translateX(-50%) translateY(2px) rotate(1deg); }
  72% { transform: translateX(-50%) translateY(-2px) rotate(-.35deg); }
  100% { transform: translateX(-50%) translateY(0) rotate(0); }
}
@keyframes seal-release {
  0% { opacity: 1; transform: translate(-50%,-50%) scale(1) rotate(0); }
  45% { opacity: 1; transform: translate(-50%,-75%) scale(1.18) rotate(-12deg); }
  100% { opacity: 0; transform: translate(-50%,-120%) scale(.25) rotate(28deg); }
}
@keyframes paper-emerge {
  0% { top: 112px; opacity: 0; transform: translateX(-50%) translateY(95px) rotateX(-20deg) rotateZ(-2deg) scale(.82); }
  46% { top: 20px; opacity: 1; transform: translateX(-50%) translateY(-9px) rotateX(3deg) rotateZ(.8deg) scale(1.015); }
  72% { top: 3px; transform: translateX(-50%) translateY(3px) rotateX(-1deg) rotateZ(-.3deg) scale(.985); }
  100% { top: 7px; opacity: 1; transform: translateX(-50%) translateY(0) rotateX(0) rotateZ(0) scale(.97); }
}

/* Ink appears in measured beats after the sheet has unfolded. */
.surprise-line { filter: blur(4px); will-change: opacity, transform, filter; }
.surprise-scene.is-letter-open .surprise-line {
  animation: letter-ink 1.05s var(--ease-silk) forwards;
  animation-delay: calc(.22s + var(--line-order,0) * .58s);
}
.surprise-scene.is-letter-open .surprise-paper-signature { animation: letter-ink .9s 2.75s var(--ease-silk) forwards; }
.surprise-scene.is-letter-open .surprise-paper-ornament { animation: ornament-appear 1s 3.1s var(--ease-silk) forwards; }
.surprise-scene.is-letter-open .surprise-paper-flower { animation: flower-turn 1.3s .55s var(--ease-spring) both; }
@keyframes letter-ink {
  0% { opacity: 0; transform: translate3d(0,20px,0); filter: blur(5px); }
  58% { opacity: 1; filter: blur(0); }
  100% { opacity: 1; transform: translate3d(0,0,0); filter: blur(0); }
}
@keyframes ornament-appear { from { opacity: 0; transform: translateY(10px) scale(.85); } to { opacity: .9; transform: translateY(0) scale(1); } }
@keyframes flower-turn { from { opacity: .2; transform: rotate(-32deg) scale(.72); } to { opacity: .8; transform: rotate(0) scale(1); } }

/* Falling hearts drift on different arcs instead of dropping mechanically. */
.falling-heart { animation-timing-function: cubic-bezier(.2,.58,.32,1); }
.falling-heart i { animation-duration: 3.4s; animation-timing-function: ease-in-out; }
@keyframes heart-drop {
  0% { transform: translate3d(0,-12vh,0) rotate(-18deg) scale(.72); opacity: 0; }
  12% { opacity: .78; }
  38% { transform: translate3d(calc(var(--drift, 24px) * -.35),42vh,0) rotate(9deg) scale(1); opacity: .76; }
  72% { transform: translate3d(calc(var(--drift, 24px) * .55),83vh,0) rotate(26deg) scale(.96); opacity: .68; }
  100% { transform: translate3d(var(--drift, 24px),115vh,0) rotate(43deg) scale(.82); opacity: 0; }
}
@keyframes heart-sway {
  0% { transform: translate3d(-10px,0,0) rotate(-15deg); }
  100% { transform: translate3d(13px,0,0) rotate(19deg); }
}

/* A quieter, intentional hover on decorative artwork. */
.art-frame { transition: transform .9s var(--ease-silk), box-shadow .9s ease; }
.art-frame:hover { transform: translateY(-5px); box-shadow: 0 35px 82px rgba(107,69,63,.16); }
.floating-star { transition: color .4s ease; }
.art-frame:hover ~ .star-a { color: var(--rose); }

@media (max-width: 800px) {
  .surprise-scene.is-letter-open { min-height: 590px; }
  .surprise-scene.is-letter-open .surprise-paper { height: min(550px, calc(92vh - 190px)); }
}
@media (max-width: 420px) {
  .surprise-scene.is-letter-open { min-height: 570px; }
  .surprise-scene.is-letter-open .surprise-paper { height: min(535px, calc(94vh - 165px)); min-height: 420px; }
}
@media (max-width: 420px) {
  .card-preview { width: min(88vw, 340px); }
  .preview-inner { padding: 27px 22px 20px; }
  .preview-small-title { margin-top: 29px; }
  .preview-divider { margin: 10px 0 14px; }
  .preview-message, .preview-wish { font-size: 10px; line-height: 1.52; }
  .preview-message { margin-top: 13px; }
  .preview-wish { margin-top: 8px; }
  .preview-love { margin-top: 12px; font-size: 19px; }
  .preview-signature { margin-top: 13px; }
}

@media (prefers-reduced-motion: reduce) {
  .button, .button::before, .button::after, .gratitude-card, .card-preview,
  .surprise-panel, .surprise-close, .surprise-envelope, .surprise-envelope-flap,
  .surprise-envelope-seal, .surprise-paper, .header-link, .back-top {
    animation: none !important;
    transition-duration: .01ms !important;
  }
}
