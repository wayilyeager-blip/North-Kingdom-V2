(function(){
  if (window.__COMMON__) return;
  window.__COMMON__ = 1;

  window.__esc = function(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  };
  window.__avatarUrl = function(p){
    if(!p) return '';
    if(/^(https?:|data:|\/|\.\.\/)/i.test(p)) return p;
    return '../' + p;
  };


  window.__countUp = function(el, target, suffixHtml, dur){
    if (!el) return;
    dur = dur || 1300;
    target = Number(target) || 0;
    var start = performance.now();
    function tick(now){
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.innerHTML = val.toLocaleString("en-US") + (suffixHtml || "");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  window.__attachTilt = function(el){
    if (!el || el.__tilt) return;
    el.__tilt = 1;
    var raf;
    function move(e){
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){
        el.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 6) + "deg)";
      });
    }
    function leave(){
      el.style.transform = "";
      el.classList.remove("tilting");
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", function(){ el.classList.add("tilting"); });
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
  };

  window.__rankBadge = function(role){
    if (!role) return "";
    var r = String(role).trim();
    var L = {
      "\u0627\u0644\u0644\u0648\u0631\u062f": ["\ud83d\udc51", "rank-lord"],
      "\u0648\u0632\u064a\u0631": ["\ud83c\udfdb\ufe0f", "rank-minister"],
      "\u0645\u0634\u0631\u0641": ["\ud83d\udee1\ufe0f", "rank-moderator"],
      "\u0639\u0636\u0648": ["\ud83c\udf96\ufe0f", "rank-member"]
    };
    var m = L[r] || ["\u2022", "rank-member"];
    return '<span class="rank-badge ' + m[1] + '">' + m[0] + ' ' + r + '</span>';
  };

  function _hash(s){
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
    return h.toString(36).toUpperCase();
  }

  window.__receiptId = function(){
    var y = new Date().getFullYear();
    var seed = Date.now() + "-" + Math.random() + "-" + (navigator.userAgent || "");
    return "NRTH-" + y + "-" + _hash(seed).slice(0, 6);
  };

  window.__memberId = function(n){
    var h = 0;
    for (var i = 0; i < n.length; i++){ h = (h * 31 + n.charCodeAt(i)) >>> 0; }
    return "NRTH-VIP-" + String(100000 + (h % 900000));
  };

  window.__startRoyalParticles = function(){
    if (document.getElementById("royalParticles")) return;
    var c = document.createElement("div");
    c.id = "royalParticles";
    document.body.appendChild(c);
    for (var i = 0; i < 12; i++){
      var p = document.createElement("div");
      p.className = "royal-particle";
      p.style.left = (Math.random() * 100) + "%";
      p.style.animationDuration = (9 + Math.random() * 9) + "s";
      p.style.animationDelay = (Math.random() * 9) + "s";
      c.appendChild(p);
    }
  };

  window.__toast = function(msg){
    var t = document.getElementById("toast");
    if (!t){ t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function(){ t.classList.remove("show"); }, 2200);
  };
})();
