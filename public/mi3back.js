// 아이폰 등 뒤로가기 버튼이 없는 환경을 위한 공용 뒤로가기 버튼 (모바일 화면에서만 보임)
(function () {
  if (document.querySelector('.mi3back')) return; // 이미 자체 버튼이 있는 페이지
  var p = location.pathname;
  var parent = /^\/play\/.+/.test(p) ? '/play/' : /^\/reels-board\/video/.test(p) ? '/reels-board/' : /^\/taromiya\/.+/.test(p) ? '/taromiya/' : /^\/play\/?$/.test(p) ? '/' : '/tools';
  var a = document.createElement('a');
  a.className = 'mi3back mi3back-auto'; a.href = parent; a.setAttribute('aria-label', '뒤로 가기'); a.textContent = '←';
  a.addEventListener('click', function (e) {
    var same = document.referrer && document.referrer.indexOf(location.origin) === 0;
    if (same && history.length > 1) { e.preventDefault(); history.back(); }
  });
  var s = document.createElement('style');
  s.textContent = '.mi3back-auto{display:none}@media (max-width:820px){.mi3back-auto{display:grid;place-items:center;position:fixed;left:12px;bottom:max(14px,calc(env(safe-area-inset-bottom) + 8px));z-index:2147483000;width:44px;height:44px;border-radius:999px;background:rgba(17,17,17,.82);color:#fff;font:700 20px/1 system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.mi3back-auto:active{transform:scale(.94)}}';
  document.head.appendChild(s);
  (document.body || document.documentElement).appendChild(a);
})();
