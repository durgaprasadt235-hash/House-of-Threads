"use client";

/**
 * Elphino opening slide — exact replica of the reference weave montage:
 * six hard-cut renders of woven garments knitting/unravelling on flat
 * studio backgrounds, no text, Elphino logo bottom-left only.
 * 12s loop: grey top on hanger (unravelling) -> blue split macro ->
 * rust hooded back -> dark hooded close-up -> open-grid top growing ->
 * green plaid patch hold -> loop.
 */
export function ElphinoOpeningSlide() {
  return (
    <section aria-label="Elphino" className="weave-slide">
      <style>{css}</style>

      {/* Scene 1 — grey woven top on hanger, hem unravelling */}
      <div className="ws-scene ws-s1">
        <div className="ws-hanger" aria-hidden />
        <div className="ws-garment ws-top ws-grey ws-unravel" aria-hidden />
      </div>

      {/* Scene 2 — blue split screen with weave macro */}
      <div className="ws-scene ws-s2">
        <div className="ws-split-top">
          <div className="ws-garment ws-top ws-blue ws-fray" aria-hidden />
        </div>
        <div className="ws-split-macro" aria-hidden />
      </div>

      {/* Scene 3 — rust plaid hooded garment, back three-quarter */}
      <div className="ws-scene ws-s3">
        <div className="ws-garment ws-hooded ws-rust ws-fray ws-turn" aria-hidden />
      </div>

      {/* Scene 4 — dark hooded close-up */}
      <div className="ws-scene ws-s4">
        <div className="ws-garment ws-hooded ws-dark ws-fray ws-zoom" aria-hidden />
      </div>

      {/* Scene 5 — open-grid top knitting itself downward on hanger */}
      <div className="ws-scene ws-s5">
        <div className="ws-hanger" aria-hidden />
        <div className="ws-garment ws-top ws-grid ws-grow" aria-hidden />
      </div>

      {/* Scene 6 — green plaid patch, held end frame */}
      <div className="ws-scene ws-s6">
        <div className="ws-patch" aria-hidden />
      </div>

      <div className="ws-logo" aria-hidden>ELPHINO</div>
    </section>
  );
}

const css = `
.weave-slide{position:relative;height:100svh;min-height:560px;overflow:hidden;background:#b9beb4}
.ws-scene{position:absolute;inset:0;opacity:0;animation:ws-cut 12s linear infinite}
.ws-s1{background:#b9beb4}
.ws-s2{background:#c4c7c2}
.ws-s3{background:#aea599}
.ws-s4{background:#aea599}
.ws-s5{background:#b8beb2}
.ws-s6{background:#aea599}
/* each scene visible only in its hard-cut window of the 12s loop */
@keyframes ws-cut{0%{opacity:1}20.7%{opacity:1}20.8%{opacity:0}100%{opacity:0}}
.ws-s2{animation-name:ws-cut2}.ws-s3{animation-name:ws-cut3}
.ws-s4{animation-name:ws-cut4}.ws-s5{animation-name:ws-cut5}.ws-s6{animation-name:ws-cut6}
@keyframes ws-cut2{0%{opacity:0}20.7%{opacity:0}20.8%{opacity:1}30.7%{opacity:1}30.8%{opacity:0}100%{opacity:0}}
@keyframes ws-cut3{0%{opacity:0}30.7%{opacity:0}30.8%{opacity:1}50.7%{opacity:1}50.8%{opacity:0}100%{opacity:0}}
@keyframes ws-cut4{0%{opacity:0}50.7%{opacity:0}50.8%{opacity:1}65.7%{opacity:1}65.8%{opacity:0}100%{opacity:0}}
@keyframes ws-cut5{0%{opacity:0}65.7%{opacity:0}65.8%{opacity:1}94%{opacity:1}94.1%{opacity:0}100%{opacity:0}}
@keyframes ws-cut6{0%{opacity:0}94%{opacity:0}94.1%{opacity:1}100%{opacity:1}}
.ws-logo{position:absolute;left:6%;bottom:5%;z-index:5;font-family:Georgia,'Times New Roman',serif;font-size:clamp(15px,2.2vw,22px);letter-spacing:.42em;color:#1b1712;mix-blend-mode:multiply}
.ws-hanger{position:absolute;left:50%;top:3%;width:min(46vw,340px);height:70px;transform:translateX(-50%);border-top:3px solid #c8a878;border-radius:50% 50% 0 0}
.ws-hanger::before{content:"";position:absolute;left:50%;top:-34px;width:26px;height:34px;transform:translateX(-50%);border:3px solid #b08d5a;border-bottom:none;border-radius:16px 16px 0 0}
.ws-garment{position:absolute;left:50%;transform:translateX(-50%)}
.ws-top{top:8%;width:min(88vw,620px);height:56%;
  clip-path:polygon(38% 0,62% 0,78% 4%,100% 22%,92% 34%,84% 30%,84% 100%,16% 100%,16% 30%,8% 34%,0 22%,22% 4%)}
.ws-hooded{top:12%;width:min(72vw,520px);height:64%;
  clip-path:polygon(40% 0,60% 0,72% 10%,88% 20%,100% 78%,86% 84%,82% 40%,82% 100%,18% 100%,18% 40%,14% 84%,0 78%,12% 20%,28% 10%)}
.ws-grey{background:
  repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 2px,transparent 2px 7px),
  repeating-linear-gradient(0deg,rgba(0,0,0,.10) 0 3px,transparent 3px 26px),
  linear-gradient(160deg,#9aa0a4,#6e7278 60%,#5d6167)}
.ws-blue{background:
  repeating-linear-gradient(45deg,rgba(255,255,255,.16) 0 2px,transparent 2px 6px),
  repeating-linear-gradient(-45deg,rgba(0,0,0,.18) 0 2px,transparent 2px 6px),
  linear-gradient(160deg,#3e6391,#2e4a6b)}
.ws-rust{background:
  repeating-linear-gradient(90deg,rgba(201,138,122,.45) 0 26px,transparent 26px 74px),
  repeating-linear-gradient(0deg,rgba(90,40,30,.35) 0 20px,transparent 20px 64px),
  repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 2px,transparent 2px 6px),
  linear-gradient(160deg,#b46a52,#9a4a3c)}
.ws-dark{background:
  repeating-linear-gradient(90deg,rgba(120,140,110,.20) 0 22px,transparent 22px 66px),
  repeating-linear-gradient(0deg,rgba(200,190,160,.12) 0 16px,transparent 16px 54px),
  repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 2px,transparent 2px 6px),
  linear-gradient(160deg,#2c3530,#1e2422)}
.ws-grid{background:
  repeating-linear-gradient(90deg,#7a7e80 0 3px,transparent 3px 16px),
  repeating-linear-gradient(0deg,#7a7e80 0 3px,transparent 3px 16px)}
.ws-fray{mask-image:linear-gradient(180deg,#000 82%,transparent 100%);
  -webkit-mask-image:linear-gradient(180deg,#000 82%,transparent 100%)}
.ws-unravel{animation:ws-unravel 2.5s ease-in infinite}
@keyframes ws-unravel{0%{clip-path:polygon(38% 0,62% 0,78% 4%,100% 22%,92% 34%,84% 30%,84% 100%,16% 100%,16% 30%,8% 34%,0 22%,22% 4%)}
  100%{clip-path:polygon(38% 0,62% 0,78% 4%,84% 12%,84% 16%,16% 16%,16% 12%,22% 4%)}}
.ws-grow{transform-origin:top center;animation:ws-grow 3.4s ease-out infinite}
@keyframes ws-grow{0%{transform:translateX(-50%) scale(.55,.25);opacity:.75}100%{transform:translateX(-50%) scale(1,1);opacity:1}}
.ws-turn{animation:ws-turn 2.4s ease-in-out infinite}
@keyframes ws-turn{0%{transform:translateX(-50%) rotateY(-9deg)}100%{transform:translateX(-50%) rotateY(7deg) scale(1.05)}}
.ws-zoom{width:min(92vw,700px);top:6%;height:80%;animation:ws-zoom 1.8s ease-out infinite}
@keyframes ws-zoom{0%{transform:translateX(-50%) scale(1)}100%{transform:translateX(-50%) scale(1.08)}}
.ws-split-top{position:absolute;inset:0 0 45% 0}
.ws-split-top .ws-top{top:6%;height:88%}
.ws-split-macro{position:absolute;left:0;right:0;bottom:0;height:45%;background:
  repeating-linear-gradient(45deg,#e8e2d4 0 7px,#3e6391 7px 15px,#16222e 15px 26px),
  repeating-linear-gradient(-45deg,rgba(0,0,0,.35) 0 5px,transparent 5px 14px)}
.ws-patch{position:absolute;left:50%;top:50%;width:min(55vw,440px);height:25%;transform:translate(-50%,-50%) rotate(-1deg);
  background:
  repeating-linear-gradient(90deg,rgba(232,226,212,.55) 0 12px,transparent 12px 52px,rgba(154,74,60,.5) 52px 56px,transparent 56px 96px),
  repeating-linear-gradient(0deg,rgba(46,59,42,.55) 0 18px,transparent 18px 58px),
  repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 2px,transparent 2px 6px),
  linear-gradient(150deg,#4a5d3a,#2e3b2a);
  mask-image:radial-gradient(closest-side,#000 88%,transparent 100%);
  -webkit-mask-image:radial-gradient(closest-side,#000 88%,transparent 100%)}
@media (prefers-reduced-motion:reduce){.ws-scene,.ws-unravel,.ws-grow,.ws-turn,.ws-zoom{animation:none}.ws-s1{opacity:1}}
`;
