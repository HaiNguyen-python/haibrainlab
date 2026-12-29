// Interactive Brain Lab — explains technical words where they appear.
// The first time a glossary term shows up in a card it gets a dotted underline; hovering, tapping or focusing it
// opens a small box with the plain-language definition from the Jargon buster (GLOSSARY in app.js, in the page language).
// The table below is aligned with GLOSSARY by position: [key for checking, English spellings, Vietnamese spellings].
(function () {
  'use strict';
  if (typeof GLOSSARY === 'undefined') return;
  var lang = (typeof LANG !== 'undefined' && LANG === 'vi') ? 'vi' : 'en';
  var A = [
    ['Action potential', ['action potential', 'action potentials'], ['điện thế hoạt động']],
    ['Acetylcholine', ['acetylcholine'], ['acetylcholine']],
    ['Adrenaline', ['adrenaline'], ['adrenaline']],
    ['Amygdala', ['amygdala'], ['hạch hạnh nhân']],
    ['AMPA receptor', ['AMPA receptor', 'AMPA receptors', 'AMPA'], ['thụ thể AMPA', 'AMPA']],
    ['Axon', ['axon', 'axons'], ['sợi trục']],
    ['Basal ganglia', ['basal ganglia'], ['hạch nền']],
    ['BDNF', ['BDNF'], ['BDNF']],
    ['Brainstem', ['brainstem'], ['thân não']],
    ['Brodmann area', ['Brodmann area', 'Brodmann areas'], ['vùng Brodmann']],
    ['Cerebellum', ['cerebellum'], ['tiểu não']],
    ['Consolidation', ['consolidation', 'consolidate', 'consolidates', 'consolidated'], ['củng cố']],
    ['Cortex', ['cortex'], ['vỏ não']],
    ['Cortisol', ['cortisol'], ['cortisol']],
    ['Default mode network', ['default mode network', 'default mode'], ['mạng chế độ mặc định']],
    ['Dendrite', ['dendrite', 'dendrites'], ['đuôi gai']],
    ['Dopamine', ['dopamine'], ['dopamine']],
    ['EEG', ['EEG'], ['EEG', 'điện não đồ']],
    ['Endorphins', ['endorphin', 'endorphins'], ['endorphin']],
    ['Excitatory', ['excitatory', 'inhibitory', 'inhibition'], ['ức chế']],
    ['f–I curve', ['f–I curve'], ['đường f–I']],
    ['GABA', ['GABA'], ['GABA']],
    ['Glia', ['glia', 'glial', 'microglia', 'astrocyte', 'astrocytes'], ['tế bào đệm', 'vi bào đệm']],
    ['Glutamate', ['glutamate'], ['glutamate']],
    ['Gyrus', ['gyrus', 'gyri', 'sulcus', 'sulci'], ['hồi não', 'rãnh não']],
    ['Hippocampus', ['hippocampus', 'hippocampal', 'hippocampi'], ['hồi hải mã']],
    ['Hodgkin', ['Hodgkin–Huxley'], ['Hodgkin–Huxley']],
    ['Hypothalamus', ['hypothalamus'], ['vùng dưới đồi']],
    ['Ion channel', ['ion channel', 'ion channels'], ['kênh ion']],
    ['Izhikevich', ['Izhikevich'], ['Izhikevich']],
    ['Locus coeruleus', ['locus coeruleus'], ['nhân lục']],
    ['LTP', ['LTP', 'LTD', 'long-term potentiation'], ['LTP', 'LTD', 'tăng cường dài hạn']],
    ['Membrane potential', ['membrane potential'], ['điện thế màng']],
    ['Myelin', ['myelin', 'myelinated'], ['myelin']],
    ['Neurogenesis', ['neurogenesis'], ['sinh nơ-ron mới']],
    null, // Neuron: too common to underline
    ['Neurotransmitter', ['neurotransmitter', 'neurotransmitters'], ['chất dẫn truyền thần kinh', 'chất dẫn truyền']],
    ['NMDA receptor', ['NMDA receptor', 'NMDA receptors', 'NMDA'], ['thụ thể NMDA', 'NMDA']],
    ['Noradrenaline', ['noradrenaline'], ['noradrenaline']],
    ['Nucleus accumbens', ['nucleus accumbens'], ['nhân cạnh vách']],
    ['Oxytocin', ['oxytocin'], ['oxytocin']],
    ['Plasticity', ['plasticity'], ['tính dẻo']],
    ['Prefrontal cortex', ['prefrontal cortex', 'prefrontal'], ['vỏ não trước trán', 'vỏ trước trán']],
    ['Raster plot', ['raster plot', 'raster'], ['biểu đồ raster']],
    ['Refractory period', ['refractory period', 'refractory'], ['thời gian trơ']],
    ['Reward prediction error', ['reward prediction error', 'prediction error'], ['sai số dự đoán phần thưởng', 'sai số dự đoán']],
    ['Serotonin', ['serotonin'], ['serotonin']],
    ['Sharp-wave ripple', ['sharp-wave ripple', 'sharp-wave ripples'], ['sóng gợn sắc']],
    ['Sleep spindle', ['sleep spindle', 'sleep spindles', 'spindles'], ['thoi ngủ']],
    ['STDP', ['STDP'], ['STDP']],
    ['Synapse', ['synapse', 'synapses'], ['khớp thần kinh']],
    ['Thalamus', ['thalamus'], ['đồi thị']],
    ['Threshold', ['threshold'], ['ngưỡng']],
    ['Working memory', ['working memory'], ['trí nhớ làm việc']],
    ['Lobes', ['frontal lobe', 'frontal lobes', 'parietal lobe', 'occipital lobe', 'temporal lobe', 'temporal lobes'], ['thùy trán', 'thùy đỉnh', 'thùy chẩm', 'thùy thái dương']],
    ['Hemisphere', ['hemisphere', 'hemispheres'], ['bán cầu']],
    ['Motor cortex', ['motor cortex'], ['vỏ vận động', 'vỏ não vận động']],
    ['Somatosensory cortex', ['somatosensory cortex', 'somatosensory'], ['vỏ cảm giác thân thể', 'vỏ não cảm giác thân thể']],
    ['Broca', ['Broca’s area', 'Broca'], ['vùng Broca', 'Broca']],
    ['Wernicke', ['Wernicke’s area', 'Wernicke'], ['vùng Wernicke', 'Wernicke']],
    ['Insula', ['insula'], ['thùy đảo']],
    ['Anterior cingulate', ['anterior cingulate cortex', 'anterior cingulate', 'cingulate'], ['vỏ đai trước']],
    ['Corpus callosum', ['corpus callosum'], ['thể chai']],
    ['Spinal cord', ['spinal cord'], ['tủy sống']],
    ['Striatum', ['striatum'], ['thể vân']],
    ['VTA', ['VTA', 'ventral tegmental area'], ['VTA']],
    ['Receptor', ['receptor', 'receptors'], ['thụ thể']],
    ['Vesicle', ['vesicle', 'vesicles'], ['túi synap']],
    ['EPSP', ['EPSP', 'IPSP', 'EPSPs', 'IPSPs'], ['EPSP', 'IPSP']],
    ['Interneuron', ['interneuron', 'interneurons'], ['nơ-ron trung gian']],
    ['Ion', ['ion', 'ions'], ['ion']],
    ['Hormone', ['hormone', 'hormones'], ['hormone']],
    ['Brain waves', ['brain waves', 'brain wave', 'brain rhythm', 'brain rhythms', 'theta', 'gamma'], ['sóng não', 'nhịp não', 'theta', 'gamma']],
    ['REM sleep', ['REM sleep', 'REM'], ['giấc ngủ REM', 'REM']],
    ['Body clock', ['body clock', 'circadian'], ['đồng hồ sinh học']],
    ['Adenosine', ['adenosine'], ['adenosine']],
    ['Melatonin', ['melatonin'], ['melatonin']],
    ['Lesion', ['lesion', 'lesions'], ['tổn thương']],
    ['Replay', ['replay', 'replays', 'replayed'], ['phát lại']],
    ['Executive control', ['executive control', 'executive network', 'executive function'], ['kiểm soát điều hành']],
    ['fMRI', ['fMRI'], ['fMRI']],
    ['Stroke', ['stroke'], ['đột quỵ']]
  ];
  if (lang === 'en') A.forEach(function (a, i) { if (a && GLOSSARY[i] && GLOSSARY[i][0].toLowerCase().indexOf(a[0].toLowerCase()) < 0) console.warn('terms.js: glossary order changed at', i, a[0], GLOSSARY[i][0]); });

  var index = {}, words = [];
  A.forEach(function (a, i) { if (!a || !GLOSSARY[i]) return; (lang === 'vi' ? a[2] : a[1]).forEach(function (w) { index[w.toLowerCase()] = i; words.push(w); }); });
  words.sort(function (x, y) { return y.length - x.length; });
  var re;
  try { re = new RegExp('(?<![\\p{L}\\p{N}])(' + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?![\\p{L}\\p{N}])', 'giu'); }
  catch (e) { return; } // very old browsers: no inline explanations, the Jargon buster still works

  var ROOTS = ['tab-start', 'tab-neuron', 'tab-synapse', 'tab-network', 'tab-brain', 'tab-live', 'tab-lang'];
  var SKIP = 'script,style,h1,h2,h3,button,select,option,label,input,textarea,svg,canvas,code,pre,a,summary,output,.gl,.gterm,.nogl,.readout,.pill,.meter,.lbl3d,.chem,.hero,.toc,.quiz,.bchips,.tbl th,#legend3d,#tip3d,#liveOverlay';
  var BLOCK = '.card,.lesson,details,aside,.try,.take,.micro';

  function linkIn(root) {
    if (!root || !root.querySelectorAll) return;
    var seen = new Map();
    function seenIn(el) { var b = el.closest(BLOCK) || root; var s = seen.get(b); if (!s) { s = new Set(); b.querySelectorAll('.gl').forEach(function (g) { s.add(g.getAttribute('data-g')); }); seen.set(b, s); } return s; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = w.nextNode())) { var p = n.parentElement; if (!p || n.nodeValue.length < 3 || p.closest(SKIP)) continue; nodes.push(n); }
    nodes.forEach(function (node) {
      var text = node.nodeValue, s = seenIn(node.parentElement), out = null, last = 0, m; re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var gi = String(index[m[1].toLowerCase()]); if (gi === 'undefined' || s.has(gi)) continue; s.add(gi);
        if (!out) out = document.createDocumentFragment();
        if (m.index > last) out.appendChild(document.createTextNode(text.slice(last, m.index)));
        var sp = document.createElement('span'); sp.className = 'gl'; sp.setAttribute('data-g', gi); sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.textContent = m[1]; out.appendChild(sp);
        last = m.index + m[1].length;
      }
      if (out) { if (last < text.length) out.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(out, node); }
    });
  }

  // ---- the explanation box
  var tip = document.createElement('div'); tip.id = 'glTip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.appendChild(tip);
  var cur = null, hideT = 0;
  function show(el) {
    var g = GLOSSARY[+el.getAttribute('data-g')]; if (!g) return; clearTimeout(hideT); cur = el;
    tip.textContent = ''; var b = document.createElement('b'); b.textContent = g[0]; var d = document.createElement('span'); d.textContent = g[1]; tip.appendChild(b); tip.appendChild(d);
    tip.hidden = false; var r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, vw = document.documentElement.clientWidth;
    var x = Math.max(8, Math.min(vw - tw - 8, r.left + r.width / 2 - tw / 2)), y = r.bottom + 8; if (y + th > window.innerHeight - 8 && r.top - th - 8 > 0) y = r.top - th - 8;
    tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
  }
  function hide() { tip.hidden = true; cur = null; }
  document.addEventListener('mouseover', function (e) { var g = e.target.closest && e.target.closest('.gl'); if (g) show(g); else if (cur && !tip.contains(e.target)) { clearTimeout(hideT); hideT = setTimeout(hide, 180); } });
  document.addEventListener('focusin', function (e) { var g = e.target.closest && e.target.closest('.gl'); if (g) show(g); });
  document.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('.gl')) hide(); });
  document.addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('.gl'); if (g) show(g); else if (!tip.contains(e.target)) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gl')) { e.preventDefault(); show(e.target); } });
  window.addEventListener('scroll', function () { if (cur) hide(); }, { passive: true });

  // ---- first pass, then keep up with text the app writes later (scenario steps, region notes, lesson stages)
  var roots = ROOTS.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var pending = new Set(), timer = 0;
  var mo = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) { var t = list[i].target; if (t.nodeType !== 1 || t.closest(SKIP) || (t.textContent || '').length < 40) continue; pending.add(t); }
    if (pending.size && !timer) timer = setTimeout(flush, 200);
  });
  function watch() { roots.forEach(function (r) { mo.observe(r, { childList: true, subtree: true }); }); }
  function flush() { timer = 0; mo.disconnect(); pending.forEach(function (t) { if (document.contains(t)) linkIn(t); }); pending.clear(); watch(); }
  roots.forEach(linkIn); watch();
})();
