// auto-extracted page script from guild-bank/guild.html

/* ===== inline script #1 ===== */
(function(){
  var D = window.NORTH_DATA || {};
  var currency = D.currency || 'بيلي ¥';
  var params = new URLSearchParams(location.search);
  var key = params.get('g') || '';
  var guilds = D.guilds || {};
  if (!guilds['نقابة سول'] && !guilds['سول']) {
    guilds['نقابة سول'] = { slug: 'sol', icon: '☀️', treasury: 0, members: [] };
  }
  var g = guilds[key];

  if (!g) {
    for (var kk in guilds) {
      var sl = (guilds[kk].slug || '').toLowerCase();
      if (sl === String(key).toLowerCase()) { g = guilds[kk]; key = kk; break; }
    }
  }

  if (!g) {
    document.getElementById('guild-name-display').textContent = 'النقابة غير موجودة';
    document.getElementById('members-container').innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted)">النقابة غير موجودة</p>';
    return;
  }

  var slug = g.slug || String(key).toLowerCase();
  var members = g.members || [];
  var lord = '-';
  members.forEach(function(m){ if (/^(ال)?لورد$/.test(m.role || '')) lord = m.name; });

  document.title = key + ' | مملكة نورث';
  document.getElementById('header-icon').textContent = g.icon || '❄️';
  document.getElementById('guild-name-display').textContent = key;
  document.getElementById('card-guild-icon').textContent = g.icon || '❄️';
  document.getElementById('card-guild-name').textContent = key;
  document.getElementById('card-guild-lord').textContent = lord;

  var treasuryEl = document.getElementById('guild-treasury');
  if (treasuryEl) {
    if (window.__countUp) window.__countUp(treasuryEl, Number(g.treasury || 0), ' <span>' + __esc(currency) + '</span>');
    else treasuryEl.innerHTML = Number(g.treasury || 0).toLocaleString('en-US') + ' <span>' + __esc(currency) + '</span>';
  }

  var countEl = document.getElementById('members-count');
  if (countEl) countEl.textContent = members.length + ' عضو';

  var container = document.getElementById('members-container');
  if (!container) return;
  container.innerHTML = '';

  if (!members.length) {
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted)">لا يوجد أعضاء حالياً</p>';
    return;
  }

  members.forEach(function(m){
    var a = document.createElement('a');
    a.className = 'member-card';
    a.href = 'profile.html?name=' + encodeURIComponent(m.name || '') + '&g=' + encodeURIComponent(slug);

    var avatarHtml = '';
    var av = m.avatar || m.photo || '';
    if (av) {
      avatarHtml = '<img src="' + __esc(window.__avatarUrl ? window.__avatarUrl(av) : av) + '" alt="" onerror="this.style.display=\'none\';this.parentNode.textContent=\'' + __esc((m.name || '?').charAt(0)) + '\'">';
    } else {
      avatarHtml = __esc((m.name || '?').charAt(0));
    }

    var roleHtml = '';
    if (m.role) {
      roleHtml = window.__rankBadge ? window.__rankBadge(m.role) : '<span class="member-role">' + __esc(m.role) + '</span>';
    }

    a.innerHTML =
      '<div class="member-avatar">' + avatarHtml + '</div>' +
      '<div class="member-name">' + __esc(m.name || '') + '</div>' +
      '<div class="member-role-wrap">' + roleHtml + '</div>' +
      '<div class="member-balance">' + Number(m.balance || 0).toLocaleString('en-US') + ' ' + __esc(currency) + '</div>';

    container.appendChild(a);
  });

  if (window.__attachTilt) window.__attachTilt(document.getElementById('bank-card'));
  if (window.__startRoyalParticles) window.__startRoyalParticles();
})();


/* ===== سجل العمليات المالية (توزيع الأوامر) ===== */
(function(){
  var D = window.NORTH_DATA || {};
  var currency = D.currency || 'بيلي ¥';
  var params = new URLSearchParams(location.search);
  var key = params.get('g') || '';
  var guilds = D.guilds || {};
  var g = guilds[key];
  if (!g) {
    for (var kk in guilds) {
      var sl = (guilds[kk].slug || '').toLowerCase();
      if (sl === String(key).toLowerCase()) { g = guilds[kk]; key = kk; break; }
    }
  }
  if (!g) return;
  var slug = g.slug || String(key).toLowerCase();

  // جمع العمليات المالية الخاصة بهذه النقابة من مصادر البيانات المتاحة
  var ops = [];
  function pushOp(o){
    if (!o) return;
    var amt = Number(o.amount || o.value || 0);
    if (!amt) return;
    ops.push({
      type: o.type || o.kind || 'توزيع',
      member: o.member || o.name || o.to || '',
      amount: amt,
      reason: o.reason || o.note || o.desc || '',
      date: o.date || o.createdAt || o.time || null,
      source: o.source || ''
    });
  }

  // 1) عمليات مباشرة داخل النقابة
  if (Array.isArray(g.operations)) g.operations.forEach(pushOp);
  if (Array.isArray(g.transactions)) g.transactions.forEach(pushOp);
  if (Array.isArray(g.payouts)) g.payouts.forEach(pushOp);
  if (Array.isArray(g.distributions)) g.distributions.forEach(pushOp);

  // 2) عمليات عامة في NORTH_DATA.operations مرتبطة بالنقابة
  var globalOps = D.operations || {};
  if (Array.isArray(globalOps)) {
    globalOps.forEach(function(o){
      var gk = String(o.guild || o.guildKey || o.source || '').toLowerCase();
      if (gk === slug || gk === String(key).toLowerCase()) pushOp(o);
    });
  } else if (globalOps && typeof globalOps === 'object') {
    Object.keys(globalOps).forEach(function(k){
      var arr = globalOps[k];
      if (!Array.isArray(arr)) return;
      arr.forEach(function(o){
        var gk = String(o.guild || o.guildKey || o.source || k || '').toLowerCase();
        if (gk === slug || gk === String(key).toLowerCase()) pushOp(o);
      });
    });
  }

  // 3) المطالبات (claims) المرتبطة بالنقابة
  if (Array.isArray(D.claims)) {
    D.claims.forEach(function(c){
      var gk = String(c.guild || c.guildKey || c.source || '').toLowerCase();
      if (gk === slug || gk === String(key).toLowerCase()) {
        pushOp({
          type: c.status === 'paid' ? 'توزيع' : (c.status === 'rejected' ? 'مرفوض' : 'مطالبة'),
          member: c.member || c.name || '',
          amount: c.amount || 0,
          reason: c.reason || c.payoutNote || '',
          date: c.date || c.createdAt || null,
          source: 'claims'
        });
      }
    });
  }

  // ترتيب من الأحدث للأقدم
  ops.sort(function(a, b){
    var ta = a.date ? new Date(a.date).getTime() : 0;
    var tb = b.date ? new Date(b.date).getTime() : 0;
    return tb - ta;
  });

  // بناء قسم السجل المالي
  var container = document.querySelector('.container');
  if (!container) return;

  var section = document.createElement('section');
  section.className = 'ledger-section';
  section.id = 'guild-ledger';

  var header = document.createElement('div');
  header.className = 'section-header';
  header.style.marginTop = '26px';
  header.innerHTML = '<h3 class="section-title">السجل المالي</h3><span class="section-count">' + ops.length + ' عملية</span>';
  section.appendChild(header);

  var list = document.createElement('div');
  list.className = 'ledger-list';

  if (!ops.length) {
    list.innerHTML = '<p class="empty">لا توجد عمليات مالية مسجلة حالياً</p>';
  } else {
    ops.forEach(function(o){
      var row = document.createElement('div');
      row.className = 'ledger-item';

      var isOut = /توزيع|سحب|صرف|خصم|مرفوض/.test(o.type);
      var sign = isOut ? '-' : '+';
      var cls = isOut ? 'negative' : 'positive';

      var dateStr = '';
      if (o.date) {
        try {
          var d = new Date(o.date);
          if (!isNaN(d.getTime())) {
            dateStr = d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric' });
          }
        } catch (e) {}
      }

      var icon = /توزيع/.test(o.type) ? '🎁' : (/سحب|صرف/.test(o.type) ? '💸' : (/مرفوض/.test(o.type) ? '⛔' : (/سول/.test(o.type) ? '🏛️' : '📄')));

      row.innerHTML =
        '<div class="ledger-left">' +
          '<div class="ledger-icon">' + icon + '</div>' +
          '<div class="ledger-details">' +
            '<h4>' + __esc(o.type) + (o.member ? ' • ' + __esc(o.member) : '') + '</h4>' +
            '<p>' + __esc(o.reason || '') + (dateStr ? (o.reason ? ' • ' : '') + dateStr : '') + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="ledger-amount ' + cls + '">' + sign + ' ' + Number(o.amount).toLocaleString('en-US') + ' ' + __esc(currency) + '</div>';

      list.appendChild(row);
    });
  }

  section.appendChild(list);
  container.appendChild(section);

  // إضافة تنسيقات السجل
  var st = document.createElement('style');
  st.textContent =
    '.ledger-list{display:flex;flex-direction:column;gap:10px}' +
    '.ledger-item{background:rgba(5,8,17,.45);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px}' +
    '.ledger-left{display:flex;align-items:center;gap:10px;min-width:0}' +
    '.ledger-icon{width:38px;height:38px;border-radius:11px;background:rgba(0,212,255,.08);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:17px;flex:0 0 auto}' +
    '.ledger-details{min-width:0}' +
    '.ledger-details h4{font-size:13px;font-weight:600;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ledger-details p{font-size:10px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ledger-amount{font-size:13px;font-weight:700;white-space:nowrap;direction:ltr}' +
    '.ledger-amount.negative{color:#ff6b6b}' +
    '.ledger-amount.positive{color:#2ee6a6}';
  document.head.appendChild(st);
})();
