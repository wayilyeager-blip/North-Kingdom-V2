(function(){
  if (window.__ROYAL_SEAL_SNOW__) return;
  window.__ROYAL_SEAL_SNOW__ = 1;

  var SEAL_TEXT = "\u0645\u0639\u062a\u0645\u062f \u0645\u0646 \u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0644\u0643\u064a \u2022 NORTH KINGDOM \u2022 ";
  var sealSeq = 0;

  var css = "" +
    ".north-seal{position:absolute;left:50%;top:50%;width:148px;height:148px;margin:-74px 0 0 -74px;pointer-events:none;z-index:0;opacity:.95;filter:drop-shadow(0 0 14px rgba(0,212,255,.18))}" +
    ".balance-card > *:not(.north-seal):not(.seal),.bank-card > *:not(.north-seal):not(.seal),.account-card > *:not(.north-seal):not(.seal){position:relative;z-index:1}" +
    ".north-seal svg{width:100%;height:100%;display:block;overflow:visible}" +
    ".north-seal .seal-ring{transform-box:fill-box;transform-origin:50% 50%;animation:northSealSpin 26s linear infinite}" +
    "@keyframes northSealSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" +
    ".north-seal .seal-core{opacity:.55}" +
    "#northSnow{position:fixed;inset:0;pointer-events:none;z-index:5;overflow:hidden}" +
    ".north-flake{position:absolute;top:-10vh;color:#D6F7FF;text-shadow:0 0 8px rgba(0,212,255,.55);opacity:0;will-change:transform;animation:northSnowFall linear infinite;user-select:none;line-height:1}" +
    "@keyframes northSnowFall{0%{transform:translate3d(0,-12vh,0) rotate(0deg);opacity:0}8%{opacity:var(--o,.5)}50%{transform:translate3d(var(--dx,10px),50vh,0) rotate(170deg)}92%{opacity:var(--o,.5)}100%{transform:translate3d(calc(var(--dx,10px) * -0.6),112vh,0) rotate(360deg);opacity:0}}" +
    "@media (prefers-reduced-motion: reduce){.north-seal .seal-ring{animation:none}.north-flake{display:none}}" +
    "@media (max-width:420px){.north-seal{width:124px;height:124px;margin:-62px 0 0 -62px}}";

  var st = document.createElement('style');
  st.id = 'royalSealSnowCss';
  st.textContent = css;
  document.head.appendChild(st);

  function buildSeal(){
    var pid = 'northSealPath' + (++sealSeq);
    var wrap = document.createElement('div');
    wrap.className = 'north-seal';
    wrap.setAttribute('aria-hidden','true');
    wrap.innerHTML =
      '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><path id="' + pid + '" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs>' +
        '<g class="seal-ring">' +
          '<circle cx="100" cy="100" r="92" fill="none" stroke="rgba(0,212,255,.5)" stroke-width="1.8" stroke-dasharray="3 7"/>' +
          '<circle cx="100" cy="100" r="56" fill="none" stroke="rgba(201,214,227,.35)" stroke-width="1"/>' +
          '<text font-size="13.5" fill="rgba(123,224,255,.72)" font-family="IBM Plex Sans Arabic, sans-serif" font-weight="600" letter-spacing="1.5" direction="rtl">' +
            '<textPath href="#' + pid + '" startOffset="0%">' + SEAL_TEXT + '</textPath>' +
          '</text>' +
        '</g>' +
        '<text class="seal-core" x="100" y="101" text-anchor="middle" dominant-baseline="middle" font-size="30">\u2744\uFE0F</text>' +
      '</svg>';
    return wrap;
  }

  function attachSeals(){
    var cards = document.querySelectorAll('.balance-card, .bank-card, .account-card');
    for (var i = 0; i < cards.length; i++){
      if (cards[i].querySelector('.north-seal')) continue;
      cards[i].appendChild(buildSeal());
    }
  }

  function startSnow(){
    if (document.getElementById('northSnow')) return;
    var layer = document.createElement('div');
    layer.id = 'northSnow';
    document.body.appendChild(layer);
    var chars = ['\u2744','\u2745','\u2746','\u2726','\u2022'];
    var n = window.innerWidth < 480 ? 16 : 26;
    for (var i = 0; i < n; i++){
      var f = document.createElement('span');
      f.className = 'north-flake';
      f.textContent = chars[i % chars.length];
      var size = 7 + Math.random() * 11;
      f.style.left = (Math.random() * 100).toFixed(2) + '%';
      f.style.fontSize = size.toFixed(1) + 'px';
      f.style.animationDuration = (12 + Math.random() * 14).toFixed(1) + 's';
      f.style.animationDelay = (-Math.random() * 24).toFixed(1) + 's';
      f.style.setProperty('--dx', ((Math.random() * 26) - 13).toFixed(1) + 'px');
      f.style.setProperty('--o', (0.25 + Math.random() * 0.5).toFixed(2));
      layer.appendChild(f);
    }
  }

  function run(){ attachSeals(); startSnow(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 500);
})();
