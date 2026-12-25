// auto-extracted page script from index.html


/* ===== auto-converted onerror handlers ===== */
(function(){
  function handle(el){
    var mode = el.getAttribute('data-onerror');
    function fire(){
      if (mode === 'hide-fallback') {
        el.style.display = 'none';
        if (el.nextElementSibling) el.nextElementSibling.style.display = 'flex';
      } else if (mode === 'hide') {
        el.style.display = 'none';
      }
    }
    el.addEventListener('error', fire);
    if (el.complete && el.naturalWidth === 0) fire(); // already failed
  }
  function scan(){
    document.querySelectorAll('[data-onerror]').forEach(handle);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
})();


/* ===== inline script #1 ===== */
(function(){
  var D = window.NORTH_DATA || {};
  var esc = window.__esc;
  var currency = D.currency || "بيلي ¥";
  var bot = D.botNumber || "";

  function toast(msg){
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function(){ t.classList.remove("show"); }, 2200);
  }
  window.__toast = toast;

  function receiptId(){
    return "NRTH-" + new Date().getFullYear() + "-" + Math.random().toString(36).slice(2,7).toUpperCase();
  }

  function countUp(el, target, suffixHtml, dur){
    dur = dur || 1300;
    target = Number(target) || 0;
    var start = performance.now();
    function tick(now){
      var p = Math.min(1, (now - start) / dur);
      var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.innerHTML = val.toLocaleString("en-US") + (suffixHtml || "");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function attachTilt(el){
    if (!el) return;
    var raf;
    el.addEventListener("pointermove", function(e){
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){
        el.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 6) + "deg)";
      });
    });
    el.addEventListener("pointerenter", function(){ el.classList.add("tilting"); });
    function leave(){ el.style.transform = ""; el.classList.remove("tilting"); }
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
  }

  function openBot(action){
    if (!bot){ toast("رقم البوت غير متاح حالياً"); return; }
    var msg = action + ": نورث — " + receiptId();
    window.open("https://wa.me/" + bot + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }
  document.querySelectorAll("[data-action]").forEach(function(el){
    el.addEventListener("click", function(e){
      e.preventDefault();
      openBot(el.getAttribute("data-action"));
    });
  });

  countUp(document.getElementById("account-balance"), D.treasury || 0, ' <span>' + esc(currency) + '</span>');

  document.getElementById("stat-legions").textContent = Object.keys(D.legions || {}).length;
  document.getElementById("stat-councils").textContent = Object.keys(D.councils || {}).length;
  document.getElementById("stat-shop").textContent = Array.isArray(D.shop) ? D.shop.length : 0;

  var list = document.getElementById("announce-list");
  var items = Array.isArray(D.announcements) ? D.announcements : [];
  if (!items.length){
    document.getElementById("announce-panel").style.display = "none";
  } else {
    items.forEach(function(a){
      var row = document.createElement("div"); row.className = "announce";
      var ic = document.createElement("div"); ic.className = "announce-icon"; ic.textContent = a.icon || "❄️";
      var body = document.createElement("div");
      var h = document.createElement("h4"); h.textContent = a.title || "";
      var p = document.createElement("p"); p.textContent = a.text || "";
      body.appendChild(h); body.appendChild(p);
      row.appendChild(ic); row.appendChild(body);
      list.appendChild(row);
    });
  }

  attachTilt(document.getElementById("hero-card"));
})();


/* HIDE_BANK_ACTIONS */
(function(){
  function removeBankCards(){
    var words = ['كشف حساب','تحويل','إيداع','ايداع','سحب'];
    var els = document.querySelectorAll('button, a, .card, .action-card, .tile, [role="button"]');
    els.forEach(function(el){
      var txt = String(el.textContent||'').trim();
      if (!txt || txt.length > 40) return;
      if (words.some(function(w){ return txt === w || (txt.length <= 25 && txt.indexOf(w) !== -1); })){
        var card = el.closest('.card, .action-card, .tile, .grid > *, button, a') || el;
        card.remove();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(removeBankCards, 30); setTimeout(removeBankCards, 300); });
  else { setTimeout(removeBankCards, 30); setTimeout(removeBankCards, 300); }
})();
