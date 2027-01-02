(function () {
  var REPO = 'pc-cccc/final-exam-materials';
  var TAG = 'views';
  var BASE = 'https://github.com/' + REPO + '/releases/download/' + TAG + '/';
  var API = 'https://api.github.com/repos/' + REPO + '/releases/tags/' + TAG;

  var PDF_MAP = {
    '中国税制/中国税制期末复习课件.pdf': 'view-pdf-tax-courseware',
    '中级财务会计/中级财务会计实训 发学生版（2609）.pdf': 'view-pdf-accounting-training',
    '中级财务会计/中财实训(答案版）.pdf': 'view-pdf-accounting-training-answers',
    '中级财务会计/《中级财务会计》第8版教材 刘永泽、陈立军主编.pdf': 'view-pdf-accounting-textbook',
    '管理学/马工程—管理学.pdf': 'view-pdf-management-ppt',
    '管理学/111马工程-管理学-背诵笔记.pdf': 'view-pdf-management-recitation',
    '线性代数/《线性代数》笔记-重要知识点及典型例题整.pdf': 'view-pdf-linear-algebra-notes',
    '线性代数/线性代数复习题（无答案版）.pdf': 'view-pdf-linear-algebra-questions'
  };

  function beacon(key) {
    try {
      fetch(BASE + key + '?t=' + Date.now(), { mode: 'no-cors', cache: 'no-store' })
        .catch(function () {});
    } catch (e) {}
  }

  var targets = [];

  Array.prototype.forEach.call(document.querySelectorAll('.views[data-view]'), function (el) {
    targets.push({ key: el.getAttribute('data-view'), el: el });
  });

  var m = /[?&]file=([^&#]+)/.exec(location.search);
  if (m) {
    var p = '';
    try { p = decodeURIComponent(m[1]); } catch (e) {}
    p = p.replace(/^(\.\.\/)+/, '');
    var key = PDF_MAP[p];
    if (key) {
      var badge = document.createElement('div');
      badge.id = 'view-badge';
      badge.style.cssText = 'display:none;position:fixed;left:12px;bottom:12px;z-index:99999;' +
        'padding:1px 10px;border-radius:999px;background:rgba(255,255,255,.92);' +
        'border:1px solid #e2e2e2;font:12px/2 -apple-system,BlinkMacSystemFont,"Segoe UI",' +
        '"PingFang SC","Microsoft YaHei",sans-serif;color:#888;pointer-events:none;';
      badge.title = '浏览次数';
      document.body.appendChild(badge);
      targets.push({ key: key, el: badge });
    }
  }

  if (!targets.length) return;

  targets.forEach(function (t) { beacon(t.key); });
  beacon('view-total');

  if (!window.fetch) return;
  fetch(API)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.assets) return;
      var counts = {};
      rel.assets.forEach(function (a) { counts[a.name] = a.download_count; });
      targets.forEach(function (t) {
        var n = counts[t.key];
        if (typeof n !== 'number') return;
        t.el.textContent = '浏览 ' + n + ' 次';
        if (t.el.tagName === 'DIV') t.el.style.display = 'block';
      });
    })
    .catch(function () {});
})();
