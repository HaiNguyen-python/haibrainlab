// The museum layer: painted headers for every room, the lesson gallery on the first page, and one
// lesson on the screen at a time. It runs after app.js, so it works with the finished (and translated) page.
(function () {
  var VI = (document.documentElement.lang === 'vi');
  var L = function (en, vi) { return VI ? vi : en; };
  var $ = function (id) { return document.getElementById(id); };
  var plate = function (n, small) { return 'img/plates/' + n + (small ? '-s' : '') + '.webp'; };

  // ---------- Rooms (one per tab) ----------
  var ROOMS = [
    ['live', 'live', L('Live brain', 'Bộ não hoạt động'), L('Pick a moment, such as falling asleep or learning a word, and watch which areas light up.', 'Chọn một khoảnh khắc, như lúc ngủ hay lúc học từ mới, rồi xem vùng não nào sáng lên.')],
    ['neuron', 'neuron', L('Neuron', 'Nơ-ron'), L('Push current into one cell until it fires.', 'Truyền dòng điện vào một tế bào cho đến khi nó phát xung.')],
    ['synapse', 'synapse', L('Synapse', 'Khớp thần kinh'), L('See the gap where two cells talk, and where learning happens.', 'Khe nhỏ nơi hai tế bào nói chuyện, và là nơi việc học diễn ra.')],
    ['network', 'network', L('Network', 'Mạng nơ-ron'), L('Thousands of cells together make waves.', 'Hàng nghìn tế bào cùng nhau tạo ra sóng não.')],
    ['brain', 'brain', L('Brain map', 'Bản đồ não'), L('Turn a real 3D brain around and find out what each part does.', 'Xoay bộ não 3D và tìm hiểu từng vùng làm gì.')],
    ['lang', 'lang', L('Language class', 'Lớp ngôn ngữ'), L('What practice does to a learner\u2019s brain. Ready to show in class.', 'Luyện tập làm gì với não người học. Dùng được ngay trên lớp.')],
    ['code', 'code', L('Programming brain', 'Não khi lập trình'), L('What happens in your head when you write code.', 'Điều gì xảy ra trong đầu khi bạn viết code.')],
    ['quiz', 'quiz', L('Quiz', 'Trắc nghiệm'), L('Check what stayed with you.', 'Xem bạn nhớ được bao nhiêu.')],
    ['bench', 'bench', L('Research bench', 'Bàn nghiên cứu'), L('Classic models, checked against theory, with CSV and Python export.', 'Các mô hình kinh điển, đối chiếu lý thuyết, xuất CSV và Python.')],
  ];
  ROOMS.forEach(function (r) {
    var sec = $('tab-' + r[0]); if (!sec) return;
    var h = document.createElement('div');
    h.className = 'plate plate-' + r[0];
    h.innerHTML = '<div class="plate-text"><h1>' + r[2] + '</h1><p>' + r[3] + '</p></div><img src="' + plate(r[1]) + '" width="1200" height="670" alt="" loading="lazy" decoding="async">';
    sec.insertBefore(h, sec.firstChild);
  });
  // "1 · Neuron" in the menu: the number becomes a small index (the text itself stays the same).
  document.querySelectorAll('#nav button').forEach(function (b) {
    var m = b.textContent.match(/^(\d)(\s*·\s*)(.*)$/);
    if (m) b.innerHTML = '<i>' + m[1] + '</i><s>' + m[2] + '</s>' + m[3];
  });

  var about = $('aboutBtn'); if (about) { about.setAttribute('aria-label', about.textContent.replace(/^\W+/, '')); about.textContent = '\u24d8'; }

  // On phones the notebook and the library open from the foot of the page.
  var foot = $('footerText');
  if (foot) [['noteBtn', L('Notebook', 'Sổ ghi chép')], ['libBtn', L('Library', 'Thư viện')]].forEach(function (x) {
    var a = document.createElement('a'); a.href = '#'; a.textContent = x[1];
    a.addEventListener('click', function (e) { e.preventDefault(); $(x[0]).click(); });
    foot.appendChild(document.createTextNode(' · ')); foot.appendChild(a);
  });

  // ---------- Lessons ----------
  var PICS = { l1: 'l1', l2: 'neuron', l3: 'synapse', l4: 'network', l5: 'brain' };
  for (var k = 6; k < 16; k++) PICS['l' + k] = 'l' + k;
  var LESSONS = [];
  document.querySelectorAll('#startToc .toc a').forEach(function (a) {
    LESSONS.push({ id: a.getAttribute('href').slice(1), title: a.textContent.replace(/^\d+\s*·\s*/, '').trim(), a: a });
  });
  var done = function () { try { return JSON.parse(localStorage.getItem('brainlab.progress') || '{}'); } catch (e) { return {}; } };
  var num = function (id) { return +id.slice(1); };

  function drawGallery() {
    var d = done(), count = LESSONS.filter(function (x) { return num(x.id) <= 15 && d[x.id]; }).length;
    var next = LESSONS.filter(function (x) { return num(x.id) <= 15 && !d[x.id]; })[0];
    var cards = LESSONS.filter(function (x) { return PICS[x.id]; }).map(function (x) {
      return '<a class="lcard' + (d[x.id] ? ' learned' : '') + (next && next.id === x.id && count ? ' next' : '') + '" href="#start/' + x.id + '"><img src="' + plate(PICS[x.id], true) + '" width="600" height="335" alt="" loading="lazy" decoding="async"><span class="lnum">' + num(x.id) + '</span><b>' + x.title + '</b>' +
        (d[x.id] ? '<small>' + L('Learned', 'Đã học') + '</small>' : next && next.id === x.id && count ? '<small>' + L('Next for you', 'Bài tiếp theo') + '</small>' : '') + '</a>';
    }).join('');
    var extra = LESSONS.filter(function (x) { return !PICS[x.id]; }).map(function (x) { return '<a href="#start/' + x.id + '">' + x.title + '</a>'; }).join('');
    var rooms = ROOMS.map(function (r) {
      return '<a class="room room-' + r[0] + '" href="#' + r[0] + '"><img src="' + plate(r[1]) + '" width="1200" height="670" alt="" loading="lazy" decoding="async"><span><b>' + r[2] + '</b>' + r[3] + '</span></a>';
    }).join('');
    var f = $('factBox');   // kept across redraws: it has its own button and text
    $('gallery').innerHTML =
      '<div class="ghead"><h2>' + L('Fifteen short lessons', 'Mười lăm bài học ngắn') + '</h2><p>' +
        (count ? L('You have finished ' + count + ' of 15.', 'Bạn đã học xong ' + count + ' trên 15 bài.') : L('Start anywhere. Each one takes a few minutes and ends with one question.', 'Bắt đầu từ bài nào cũng được. Mỗi bài vài phút và có một câu hỏi ở cuối.')) + '</p></div>' +
      '<div class="lgrid">' + cards + '</div><p class="gextra">' + L('Also here:', 'Ngoài ra có:') + ' ' + extra + '</p>' +
      '<div id="factSlot"></div>' +
      '<div class="ghead"><h2>' + L('Then step into the lab', 'Rồi bước vào phòng thí nghiệm') + '</h2><p>' + L('Everything here moves. Change a value and see what the cells do.', 'Mọi thứ ở đây đều chuyển động. Thử đổi một giá trị và xem các tế bào phản ứng.') + '</p></div>' +
      '<div class="rooms">' + rooms + '</div>';
    if (f) $('factSlot').appendChild(f);
  }

  // A picture on top of each lesson, and the way to the lessons before and after it.
  LESSONS.forEach(function (x, i) {
    var card = $(x.id); if (!card) return;
    if (PICS[x.id]) {
      var im = new Image(); im.className = 'lplate'; im.width = 1200; im.height = 670; im.alt = ''; im.loading = 'lazy'; im.src = plate(PICS[x.id]);
      card.insertBefore(im, card.firstChild);
    }
    var nav = document.createElement('div'); nav.className = 'lnav';
    var p = LESSONS[i - 1], n = LESSONS[i + 1];
    nav.innerHTML = (p ? '<a href="#start/' + p.id + '"><small>' + L('Before', 'Trước') + '</small>' + p.title + '</a>' : '<span></span>') + (n ? '<a class="n" href="#start/' + n.id + '"><small>' + L('Next', 'Tiếp') + '</small>' + n.title + '</a>' : '<span></span>');
    card.appendChild(nav);
    x.a.setAttribute('href', '#start/' + x.id);
  });
  var back = document.createElement('a'); back.className = 'lback'; back.href = '#start'; back.textContent = L('All lessons', 'Tất cả bài học');
  var intro = document.querySelector('#tab-start .intro'); intro.insertBefore(back, intro.firstChild);

  var start = $('tab-start');
  function openLesson(id) {
    if (!$(id)) return;
    var nb = document.querySelector('#nav button[data-tab=start]');
    if (!start.classList.contains('active')) nb.click();
    start.classList.add('reading');
    LESSONS.forEach(function (x) { $(x.id).classList.toggle('open', x.id === id); x.a.classList.toggle('on', x.id === id); });
    if (location.hash !== '#start/' + id) history.pushState(null, '', '#start/' + id);
    window.scrollTo(0, 0);
    // The figures measure themselves when they are drawn, so draw them now that they are visible.
    window.dispatchEvent(new Event('resize'));
  }
  function showGallery() {
    start.classList.remove('reading');
    LESSONS.forEach(function (x) { $(x.id).classList.remove('open'); });
    drawGallery();
  }
  window.openLesson = openLesson;
  function follow() {
    var m = location.hash.match(/^#(?:start\/)?(l\d+)$/);
    if (m) openLesson(m[1]);
    else if (/^#(start)?$/.test(location.hash) || !location.hash) { showGallery(); window.scrollTo(0, 0); }
  }
  window.addEventListener('hashchange', follow);
  window.addEventListener('popstate', follow);
  var tabBtn = document.querySelector('#nav button[data-tab=start]');
  tabBtn.addEventListener('click', function (e) { if (e.isTrusted || !/^#start\/l/.test(location.hash)) { history.replaceState(null, '', '#start'); showGallery(); } });
  $('logoHome').addEventListener('click', function () { history.replaceState(null, '', '#start'); showGallery(); });
  drawGallery();
  follow();
})();
