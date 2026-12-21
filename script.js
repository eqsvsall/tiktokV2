// ===== ORBIT BACKGROUND =====
(() => {
  const canvas = document.getElementById('orbit-bg');
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  const THEME = 'paper';
  const COLORS = {
    dark:  { bg:'#0a0a0d', rgb:'255,255,255', grid:'rgba(255,255,255,0.035)', ring:'rgba(255,255,255,0.14)', vig:'rgba(0,0,0,0.55)' },
    paper: { bg:'#f1e8d3', rgb:'29,42,64',    grid:'rgba(29,42,64,0.05)',    ring:'rgba(29,42,64,0.16)',   vig:'rgba(29,42,64,0.10)' },
  }[THEME];
  const SPEED = 0.05, COUNT = 120;
  let W, H, DPR, parts = [];
  const mouse = { x:0, y:0, tx:0, ty:0 };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a,b) => a + Math.random()*(b-a);

  function resize(){
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  function build(){
    parts = [];
    const maxR = Math.hypot(W,H)/2 + 80;
    for(let i=0;i<COUNT;i++){
      const t = Math.random();
      parts.push({
        r: 90 + Math.sqrt(t) * (maxR - 90), a: rnd(0, TAU),
        w: rnd(4,13), h: rnd(8,52), alpha: rnd(0.05, 0.26),
        spin: rnd(0.55, 1.35), dir: Math.random() < 0.5 ? 1 : -1,
        kind: Math.random() < 0.22 ? 'corner' : (Math.random() < 0.45 ? 'dot' : 'bar'),
        arm: rnd(9, 20)
      });
    }
  }
  function drawGrid(){
    ctx.strokeStyle = COLORS.grid; ctx.lineWidth = 1;
    const step = 96;
    ctx.beginPath();
    for(let x=(W/2)%step; x<W; x+=step){ ctx.moveTo(x,0); ctx.lineTo(x,H); }
    for(let y=(H/2)%step; y<H; y+=step){ ctx.moveTo(0,y); ctx.lineTo(W,y); }
    ctx.stroke();
  }
  function drawRing(cx, cy, t){
    const rings = [
      { r:150, n:48, sp: 0.18, len:10, a:0.10 },
      { r:118, n:36, sp:-0.26, len: 7, a:0.08 },
    ];
    ctx.lineWidth = 1.4;
    for(const R of rings){
      ctx.strokeStyle = COLORS.ring; ctx.globalAlpha = R.a * 6;
      for(let i=0;i<R.n;i++){
        const ang = i/R.n*TAU + t*R.sp;
        const x1 = cx + Math.cos(ang)*R.r, y1 = cy + Math.sin(ang)*R.r;
        const x2 = cx + Math.cos(ang)*(R.r+R.len), y2 = cy + Math.sin(ang)*(R.r+R.len);
        ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }
  let last = performance.now();
  function frame(now){
    const dt = Math.min(0.05, (now-last)/1000); last = now;
    const t = now/1000;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0,0,W,H);
    drawGrid();
    const cx = W/2 + mouse.x*24, cy = H/2 + mouse.y*24;
    drawRing(cx - 140, cy - 40, t);
    const squash = 0.78;
    for(const p of parts){
      const ang = p.a + t * SPEED * p.spin * p.dir;
      const x = cx + Math.cos(ang) * p.r;
      const y = cy + Math.sin(ang) * p.r * squash;
      if(x < -60 || x > W+60 || y < -60 || y > H+60) continue;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = `rgb(${COLORS.rgb})`;
      ctx.strokeStyle = `rgb(${COLORS.rgb})`;
      if(p.kind === 'bar'){
        ctx.fillRect(x, y - p.h/2, p.w, p.h);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x+p.w/2, y - p.h/2 - p.h*0.35); ctx.lineTo(x+p.w/2, y - p.h/2);
        ctx.moveTo(x+p.w/2, y + p.h/2);             ctx.lineTo(x+p.w/2, y + p.h/2 + p.h*0.3);
        ctx.stroke();
      } else if(p.kind === 'corner'){
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y+p.arm); ctx.lineTo(x, y); ctx.lineTo(x+p.arm, y);
        ctx.stroke();
      } else { ctx.fillRect(x, y, 2, 2); }
    }
    ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(cx, cy, Math.min(W,H)*0.25, cx, cy, Math.max(W,H)*0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, COLORS.vig);
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    if(!reduce) requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { resize(); build(); });
  addEventListener('mousemove', e => { mouse.tx = (e.clientX/W - 0.5) * 2; mouse.ty = (e.clientY/H - 0.5) * 2; });
  resize(); build(); requestAnimationFrame(frame);
})();

// ===== LENIS =====
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// ===== PAGE SWITCHING =====
function switchPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => {
      if (pageId === 'home') initHomeAnimations();
      else if (pageId === 'kkj') { initKkjAnimations(); updateKkjCard(); }
      else if (pageId === 'bratvid') initBratVideoPreview();
      else if (pageId === 'brat3') generateBrat3();
      else if (pageId === 'fakedana') generateFakeDana();
      else if (pageId === 'fakeovo') generateFakeOvo();
    }, 100);
  }
}

// ===== MENU =====
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => { menuBtn.classList.toggle('active'); mobileMenu.classList.toggle('open'); });
function closeMenu() { menuBtn.classList.remove('active'); mobileMenu.classList.remove('open'); }

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger);

function initHomeAnimations() {
  gsap.to('#page-home .hero .word', { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: "power3.out", delay: 0.1 });
  gsap.to('#page-home .hero-tagline, #page-home .hero-cta', { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out", delay: 0.5 });
  gsap.utils.toArray('#page-home .tool-card').forEach((card, i) => {
    gsap.to(card, {
      scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
      y: 0, opacity: 1, duration: 0.8, delay: i * 0.05, ease: "power3.out"
    });
  });
}
initHomeAnimations();

function initKkjAnimations() {
  gsap.to('#page-kkj .hero .word', { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: "power3.out", delay: 0.1 });
  gsap.to('#page-kkj .hero-tagline', { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.5 });
}

// ===== KKJ LOGIC =====
const KKJ_CARD_W = 1000, KKJ_CARD_H = 600;
const kkjLiveCard = document.getElementById('kkjLiveCard');
const kkjScaleWrapper = document.getElementById('kkjCardScaleWrapper');

function updateKkjCardScale() {
  const wrapWidth = kkjScaleWrapper.clientWidth;
  const scale = Math.min(1, wrapWidth / KKJ_CARD_W);
  kkjLiveCard.style.transform = `scale(${scale})`;
  kkjScaleWrapper.style.height = (KKJ_CARD_H * scale) + 'px';
}
window.addEventListener('resize', updateKkjCardScale);
new ResizeObserver(updateKkjCardScale).observe(kkjScaleWrapper);
updateKkjCardScale();

const KKJ_DATA = {
  names: ['Budi Santoso','Siti Rahayu','Agus Wijaya','Rina Kartika','Dwi Prasetyo','Wulan Sari','Joko Susilo','Nur Aini','Rudi Hartono','Maya Lestari','Bambang Supriadi','Dewi Anggraini','Teguh Purnomo','Sri Wahyuni','Eko Saputra','Yuni Handayani','Hendra Gunawan','Putri Maharani','Asep Sunandar','Fitriani','Rahmat Hidayat','Intan Permata','Slamet Riyadi','Lilis Suryani','Bagus Setiawan','Ning Tyas','Taufik Hidayat','Rina Kartini','Yusuf Maulana','Ayu Wulandari','Rusdi Omaygot'],
  titles: ['Jomok Sejati, JMK5','Pelindung Al-Ghazw',"Penjaga Sifr al-Qadha'if",'Warga Kehormatan Ambasia','Saksi Perang Saudara Ngawi','Hafiz Kitab Rongawi Kuno','Ksatria Ordo Jomoknisme','Bang Jomok Senior, DPC','Pengurus Besar Al-Ghazw','Anggota Istana Mostakaytukam','Pendiri Asgor Cukur Club','Veteran Perang Babi 2022','Bendahara Jomok Wilayah','Hakim Mahkamah Jomok','Penasihat Kaisar, JMK5','Kepala Suku Jomok Pesisir','Jenderal Cukur Rambut, Ar-rusdi'],
  cities: ['Robogor, Kekaisaran Rongawi','Ambagrad, Rongawi Barat','Mostakaytukam, Rongawi Barat','Ngawi Tengah, Blok M','Bogor-Ngawi, Asgor','Rusdigard, Rongawi Barat','Seronok Town, Rongawi Selatan','Stantenburg, Rongawi Utara','Ambasia, Distrik Pelabuhan','Sifr al-Kot, Rongawi Timur','Ngawi Timur, Asgor Raya','Bogenglandia, Rongawi Barat','Kampung Cukur, Rusdigard','Pesisir Jomok, Rongawi Selatan','Al-Ghazw, Zona Perbatasan','Stasiun Mostakaytukam, Blok 7','Pelabuhan Ambasia, Dermaga 3','Ngawi, Bogenglandia'],
  notes: {
    low: ['Jomok pemula, baru daftar','Jomok gagal rehabilitasi','Jomok musiman, tetap sah','Jomok harian, bukan musiman','Jomok amatir, masih bimbel','Jomok coba-coba, belum diakui','Jomok magang, diamati 24 jam','Jomok dadakan, baru viral'],
    mid: ['Jomok sejati, amanah','Jomok aktif, taat perintah','Jomok sesuai ajaran Jomoknisme','Jomok komunal, rajin setor','Jomok bonsai, tumbuh lambat','Jomok penurut, rajin setor','Jomok agamis, rajin Ambasia','Jomok relawan Perang Babi'],
    high: ['Jomok kelas kakap, berlisensi','Jomok turun-temurun, resmi','Jomok akut, tak ada harapan','Jomok pelopor JMK5','Jomok mendunia, asli Ngawi','Jomok ilegal, tetap dilindungi','Jomok mahal, harus diundang','Jomok senior, sakti sejak lahir','Jomok sejati, pemenang BABI 2022']
  },
  statuses: { low: ['dalam peninjauan','dibatasi','kadaluarsa','sementara'], mid: ['aktif','terverifikasi','dilindungi'], high: ['terverifikasi','dilindungi','aktif'] },
  memos: [
    "Telah diperiksa oleh tim KKJ per UUN DNKR No. 1/567 SM dan Kitab Rongawi Kuno (Sifr al-Qadha'if). Yang bersangkutan terbukti jomok sejak lahir.",
    "Hasil sidang tertutup Majelis Jomok: pemegang kartu dinyatakan jomok murni tanpa unsur khianat.",
    "Berdasarkan laporan warga dan verifikasi lapangan Asgor, yang bersangkutan tercatat aktif menjomok sejak tahun 2019.",
    "Catatan petugas: pernah mengikuti pelatihan jomok di Ambasia, pulang dengan gelar tambahan.",
    "Yang bersangkutan mengaku jomok di bawah tekanan. Setelah ditinjau ulang, pengakuan tidak terbukti dan kartu tetap diterbitkan.",
    "Disetujui oleh DPC Ngawi Tengah. Yang bersangkutan berjanji setia pada JMK5.",
    "Sesuai Putusan Jomok No. 404/567 SM, pemegang kartu berhak atas seluruh fasilitas kekaisaran.",
    "Verifikasi ulang gagal dua kali karena petugas terkecoh topi. Setelah topi dilepas, ditemukan bukti kuat.",
    "Terdapat di arsip Sifr al-Qadha'if dengan nomor gudang 12-B.",
    "Yang bersangkutan berjasa menjaga Rusdigard selama Perang Saudara Ngawi.",
    "Tukang Cukur Asgor (Asli Bogor). Lulusan Institut Cukur Rambut Bogor, pendiri Ngawi Musical, cucu Ambatukam Omaygot."
  ]
};

function kkjPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function kkjRand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function kkjFnv1a(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function kkjMakeSerial(seed) { let h = 0; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; return `KSR-${String((h % 9000) + 1000)}-${String((((h >>> 7) % 9000) + 1000))}`; }

function kkjGenerateBarcode(seedStr) {
  const container = document.getElementById('kkjCardBarcode');
  container.innerHTML = '';
  let hsh = kkjFnv1a(seedStr);
  const next = () => { hsh ^= hsh << 13; hsh ^= hsh >>> 17; hsh ^= hsh << 5; return (hsh >>> 0) / 4294967295; };
  let cx = 0; const totalW = 170; let i = 0;
  while (cx < totalW) {
    const bw = 1 + Math.floor(next() * 3);
    if (i % 2 === 0) {
      const span = document.createElement('span');
      span.style.height = (40 + next() * 60) + '%';
      span.style.width = Math.min(bw, totalW - cx) + 'px';
      container.appendChild(span);
    }
    cx += bw + 1 + Math.floor(next() * 2); i++;
  }
}

function kkjFmtDate(d) { const p = (n) => String(n).padStart(2, '0'); return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`; }

function updateKkjCard() {
  const name = document.getElementById('kkjName').value.trim() || 'Budi Santoso';
  const age = document.getElementById('kkjAge').value || 21;
  const level = Math.min(10, Math.max(0, parseInt(document.getElementById('kkjLevel').value) || 7));
  const city = document.getElementById('kkjCity').value.trim() || 'Robogor';
  const band = level <= 3 ? 'low' : (level <= 6 ? 'mid' : 'high');
  const note = kkjPick(KKJ_DATA.notes[band]);
  const status = kkjPick(KKJ_DATA.statuses[band]);
  const memo = kkjPick(KKJ_DATA.memos);
  const title = level >= 8 && name.toLowerCase().includes('rusdi') ? 'Jenderal Cukur Rambut, Ar-rusdi' : kkjPick(KKJ_DATA.titles);
  const serial = kkjMakeSerial(name);

  document.getElementById('kkjCardSerial').textContent = serial;
  document.getElementById('kkjCardSerialFooter').textContent = serial;
  document.getElementById('kkjCardName').textContent = name.toUpperCase();
  document.getElementById('kkjCardAge').textContent = age + ' TAHUN';
  document.getElementById('kkjCardCity').textContent = city.toUpperCase();
  document.getElementById('kkjCardNote').textContent = note.toUpperCase();
  document.getElementById('kkjCardStatus').textContent = status.toUpperCase();
  document.getElementById('kkjCardTitleField').textContent = title;
  document.getElementById('kkjCardMemo').textContent = memo;
  document.getElementById('kkjCardLevelText').textContent = level + '/10';
  document.getElementById('kkjCardDate').textContent = 'TERBIT ' + kkjFmtDate(new Date());

  const barsContainer = document.getElementById('kkjCardLevelBars');
  barsContainer.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const span = document.createElement('span');
    if (i < level) { span.classList.add('on'); if (i >= 5) span.classList.add('high'); }
    barsContainer.appendChild(span);
  }
  kkjGenerateBarcode(name + serial);
}

function randomizeKkj() {
  document.getElementById('kkjName').value = kkjPick(KKJ_DATA.names);
  document.getElementById('kkjAge').value = kkjRand(18, 37);
  document.getElementById('kkjLevel').value = kkjRand(0, 10);
  document.getElementById('kkjCity').value = kkjPick(KKJ_DATA.cities);
  document.getElementById('kkjPhoto').value = '';
  document.getElementById('kkjCardPhotoImg').style.display = 'none';
  document.getElementById('kkjPhotoPlaceholder').style.display = 'flex';
  document.getElementById('kkjFileName').textContent = 'Tap untuk upload foto';
  updateKkjCard();
  const currentScale = parseFloat(kkjLiveCard.style.transform.replace(/[^0-9.]/g, '')) || 1;
  gsap.fromTo(kkjLiveCard, { scale: currentScale * 0.95, rotateX: 5, rotateY: -5 }, { scale: currentScale, rotateX: 0, rotateY: 0, duration: 0.4, ease: "power3.out" });
}

document.getElementById('kkjPhoto').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('kkjFileName').textContent = file.name;
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = document.getElementById('kkjCardPhotoImg');
      img.src = event.target.result; img.style.display = 'block';
      document.getElementById('kkjPhotoPlaceholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

['kkjName', 'kkjAge', 'kkjLevel', 'kkjCity'].forEach(id => { document.getElementById(id).addEventListener('input', updateKkjCard); });

async function downloadKkjPng() {
  const btn = event.target; const originalText = btn.textContent; btn.disabled = true; btn.textContent = 'Generating...';
  try {
    const originalTransform = kkjLiveCard.style.transform; kkjLiveCard.style.transform = 'none';
    const canvas = await html2canvas(kkjLiveCard, { width: KKJ_CARD_W, height: KKJ_CARD_H, scale: 2, backgroundColor: '#f4ecd9', useCORS: true, logging: false, windowWidth: KKJ_CARD_W, windowHeight: KKJ_CARD_H });
    kkjLiveCard.style.transform = originalTransform;
    canvas.toBlob(function(blob) {
      const url = URL.createObjectURL(blob); const a = document.createElement('a');
      const name = document.getElementById('kkjName').value || 'kartu-jomok';
      a.download = `KKJ-${name.replace(/\s+/g, '-')}-${Date.now()}.png`; a.href = url;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      btn.textContent = 'Downloaded!'; setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 2000);
    }, 'image/png');
  } catch (err) { console.error(err); btn.textContent = 'Gagal'; setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 2000); }
}

async function shareKkj() {
  const btn = event.target; const originalText = btn.textContent; btn.disabled = true; btn.textContent = 'Preparing...';
  try {
    const originalTransform = kkjLiveCard.style.transform; kkjLiveCard.style.transform = 'none';
    const canvas = await html2canvas(kkjLiveCard, { width: KKJ_CARD_W, height: KKJ_CARD_H, scale: 2, backgroundColor: '#f4ecd9', useCORS: true });
    kkjLiveCard.style.transform = originalTransform;
    canvas.toBlob(async function(blob) {
      const file = new File([blob], 'kartu-jomok.png', { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Kartu Keterangan Jomok', text: 'Cek kartu jomok saya!' }); btn.textContent = 'Shared!';
      } else { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); btn.textContent = 'Copied!'; }
      setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 2000);
    }, 'image/png');
  } catch (err) { console.error(err); btn.textContent = 'Gagal'; setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 2000); }
}

// ===== BRAT VIDEO =====
let bratState = { theme: 'white', blur: 0 };
const bratCanvas = document.getElementById('bratCanvas');
const bratCtx = bratCanvas.getContext('2d');

function setBratTheme(theme, btn) {
  bratState.theme = theme;
  document.querySelectorAll('#page-bratvid .theme-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); initBratVideoPreview();
}
function setBratBlur(blur, btn) {
  bratState.blur = blur;
  document.querySelectorAll('#page-bratvid .blur-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); initBratVideoPreview();
}

const BRAT_THEMES = { white: { bg: '#ffffff', text: '#000000' }, black: { bg: '#000000', text: '#ffffff' }, green: { bg: '#8ace00', text: '#000000' } };

function wrapTextBrat(ctx, text, maxWidth, fontSize) {
  ctx.font = `${fontSize}px Impact, sans-serif`;
  const words = text.split(' '); const lines = []; let cur = '';
  for (const word of words) {
    const test = cur ? cur + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && cur) { lines.push(cur); cur = word; } else { cur = test; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function measureWordBrat(ctx, word, fontSize) { ctx.font = `${fontSize}px Impact, sans-serif`; return ctx.measureText(word).width; }
function findBestFontSizeBrat(ctx, text, maxWidth, maxHeight, lineGap) {
  let lo = 10, hi = 700, best = lo;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const lines = wrapTextBrat(ctx, text, maxWidth, mid);
    const longestWord = Math.max(...text.split(' ').map(w => measureWordBrat(ctx, w, mid)));
    const totalHeight = lines.length * (mid + lineGap) - lineGap;
    if (longestWord <= maxWidth && totalHeight <= maxHeight) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
  }
  return best;
}
function calculateWordLayoutBrat(ctx, fullText, maxWidth, maxHeight, lineGap, margin, padding, boxSize) {
  const fontSize = findBestFontSizeBrat(ctx, fullText, maxWidth, maxHeight, lineGap);
  ctx.font = `${fontSize}px Impact, sans-serif`;
  const defaultSpaceWidth = ctx.measureText(' ').width;
  const fullLines = wrapTextBrat(ctx, fullText, maxWidth, fontSize);
  const totalTextHeight = fullLines.length * (fontSize + lineGap) - lineGap;
  const startY = margin + (boxSize - totalTextHeight) / 2;
  const wordLayouts = []; let currentY = startY;
  for (let l = 0; l < fullLines.length; l++) {
    const line = fullLines[l]; const lineWords = line.split(' ').filter(Boolean);
    const isLastLine = (l === fullLines.length - 1);
    const totalWordsW = lineWords.reduce((acc, w) => acc + measureWordBrat(ctx, w, fontSize), 0);
    let spaceBetween = defaultSpaceWidth;
    if (!isLastLine && lineWords.length > 1) spaceBetween = (maxWidth - totalWordsW) / (lineWords.length - 1);
    let currentX = margin + padding;
    for (const word of lineWords) {
      const wordW = measureWordBrat(ctx, word, fontSize);
      wordLayouts.push({ text: word, x: currentX, y: currentY, w: wordW, h: fontSize });
      currentX += wordW + spaceBetween;
    }
    currentY += fontSize + lineGap;
  }
  return { fontSize, wordLayouts };
}
function easeOutBack(x) { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

function drawBratFrame(ctx, wordLayouts, fontSize, wordStates, theme, blurAmount, highlightProgress, margin, boxSize) {
  const selectedTheme = BRAT_THEMES[theme] || BRAT_THEMES.white;
  const size = 1000; const x = margin, y = margin, w = boxSize, h = boxSize;
  ctx.fillStyle = selectedTheme.bg; ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = selectedTheme.bg; ctx.fillRect(x, y, w, h);
  if (!wordLayouts || wordLayouts.length === 0) return;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = selectedTheme.text;
  ctx.font = `${fontSize}px Impact, sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  if (blurAmount > 0) ctx.filter = `blur(${blurAmount}px)`;
  for (let idx = 0; idx < wordLayouts.length; idx++) {
    const item = wordLayouts[idx];
    const state = wordStates[idx] || { scale: 0, alpha: 0, visible: false };
    if (!state.visible) continue;
    const centerX = item.x + item.w / 2; const centerY = item.y + fontSize / 2;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, state.alpha));
    if (state.scale !== 1.0) { ctx.translate(centerX, centerY); ctx.scale(state.scale, state.scale); ctx.translate(-centerX, -centerY); }
    ctx.fillText(item.text, item.x, item.y);
    ctx.restore();
  }
  if (highlightProgress > 0 && highlightProgress <= 1) {
    const totalDist = boxSize * 2.8;
    const curr = margin - boxSize * 1.0 + highlightProgress * totalDist;
    const sweepW = boxSize * 0.95;
    const grad = ctx.createLinearGradient(curr, curr, curr + sweepW, curr + sweepW);
    grad.addColorStop(0.00, 'rgba(255, 255, 255, 0)'); grad.addColorStop(0.10, 'rgba(255, 255, 255, 0.35)');
    grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.95)'); grad.addColorStop(0.38, 'rgba(255, 255, 255, 0.35)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.05)'); grad.addColorStop(0.52, 'rgba(255, 255, 255, 0.05)');
    grad.addColorStop(0.60, 'rgba(255, 255, 255, 0.35)'); grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.35)'); grad.addColorStop(1.00, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad; ctx.fillRect(margin, margin, boxSize, boxSize);
  }
  ctx.restore();
}

let bratWordLayouts = null, bratFontSize = 0;

function initBratVideoPreview() {
  const text = document.getElementById('bratText').value || 'BIG MONEY NEVER COMES CLEAN';
  const margin = 70, padding = 40, boxSize = 1000 - margin * 2;
  const lineGap = 15; const maxWidth = boxSize - padding * 2; const maxHeight = boxSize - padding * 2;
  const { fontSize, wordLayouts } = calculateWordLayoutBrat(bratCtx, text, maxWidth, maxHeight, lineGap, margin, padding, boxSize);
  bratWordLayouts = wordLayouts; bratFontSize = fontSize;
  const allVisible = wordLayouts.map(() => ({ scale: 1.0, alpha: 1.0, visible: true }));
  drawBratFrame(bratCtx, wordLayouts, fontSize, allVisible, bratState.theme, bratState.blur, 0, margin, boxSize);
}
document.getElementById('bratText').addEventListener('input', initBratVideoPreview);

async function generateBratVideo() {
  const text = document.getElementById('bratText').value.trim();
  if (!text) { document.getElementById('bratStatus').textContent = 'Teks kosong!'; document.getElementById('bratStatus').className = 'status-bar error'; return; }
  const statusEl = document.getElementById('bratStatus'); statusEl.textContent = 'Mempersiapkan...'; statusEl.className = 'status-bar';
  const margin = 70, padding = 40, boxSize = 1000 - margin * 2;
  const lineGap = 15; const maxWidth = boxSize - padding * 2; const maxHeight = boxSize - padding * 2;
  const { fontSize, wordLayouts } = calculateWordLayoutBrat(bratCtx, text, maxWidth, maxHeight, lineGap, margin, padding, boxSize);
  const totalWords = wordLayouts.length; const FPS = 60; const frameStepTime = 1 / FPS;
  const staggerFrames = 5; const bounceFramesCount = 28;
  const totalBounceFrames = (totalWords - 1) * staggerFrames + bounceFramesCount;
  const secondHighlightFrames = 38;
  const holdDuration = parseFloat(document.getElementById('bratHold').value) || 1.5;
  const tasks = [];
  tasks.push({ wordStates: wordLayouts.map(() => ({ scale: 0, alpha: 0, visible: false })), highlightProgress: 0, duration: 0.15 });
  for (let f = 0; f < totalBounceFrames; f++) {
    const wordStates = wordLayouts.map((_, i) => {
      const startFrame = i * staggerFrames; const currentFrame = f - startFrame;
      if (currentFrame < 0) return { scale: 0, alpha: 0, visible: false };
      else if (currentFrame >= bounceFramesCount) return { scale: 1.0, alpha: 1.0, visible: true };
      else { const prog = currentFrame / (bounceFramesCount - 1); const bounceFactor = easeOutBack(prog); return { scale: 0.2 + (1.0 - 0.2) * bounceFactor, alpha: Math.min(1.0, prog * 1.8), visible: true }; }
    });
    tasks.push({ wordStates, highlightProgress: (f + 1) / totalBounceFrames, duration: frameStepTime });
  }
  const allVisibleStates = wordLayouts.map(() => ({ scale: 1.0, alpha: 1.0, visible: true }));
  for (let hf = 0; hf < secondHighlightFrames; hf++) tasks.push({ wordStates: allVisibleStates, highlightProgress: (hf + 1) / secondHighlightFrames, duration: frameStepTime });
  tasks.push({ wordStates: allVisibleStates, highlightProgress: 0, duration: holdDuration });

  const stream = bratCanvas.captureStream(FPS);
  const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9', videoBitsPerSecond: 5000000 });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
  const recorderPromise = new Promise((resolve) => { recorder.onstop = () => resolve(); });
  recorder.start();
  statusEl.textContent = `Merekam ${tasks.length} frames...`;
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    drawBratFrame(bratCtx, wordLayouts, fontSize, task.wordStates, bratState.theme, bratState.blur, task.highlightProgress, margin, boxSize);
    await new Promise(r => setTimeout(r, task.duration * 1000));
    statusEl.textContent = `Frame ${i + 1} / ${tasks.length}`;
  }
  recorder.stop(); await recorderPromise;
  const blob = new Blob(chunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `brat-${Date.now()}.webm`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  statusEl.textContent = 'Video berhasil di-download!'; statusEl.className = 'status-bar success';
  setTimeout(() => { statusEl.textContent = 'Siap generate lagi.'; statusEl.className = 'status-bar'; }, 3000);
}

function downloadBratFrame() {
  if (!bratWordLayouts) { initBratVideoPreview(); return; }
  const margin = 70, padding = 40, boxSize = 1000 - margin * 2;
  const lineGap = 15; const maxWidth = boxSize - padding * 2; const maxHeight = boxSize - padding * 2;
  const text = document.getElementById('bratText').value || 'BIG MONEY NEVER COMES CLEAN';
  const { fontSize, wordLayouts } = calculateWordLayoutBrat(bratCtx, text, maxWidth, maxHeight, lineGap, margin, padding, boxSize);
  const allVisible = wordLayouts.map(() => ({ scale: 1.0, alpha: 1.0, visible: true }));
  drawBratFrame(bratCtx, wordLayouts, fontSize, allVisible, bratState.theme, bratState.blur, 0, margin, boxSize);
  bratCanvas.toBlob(function(blob) {
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `brat-frame-${Date.now()}.png`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, 'image/png');
}

// ===== BRAT 3 =====
let brat3State = { blur: 0 };
const brat3Canvas = document.getElementById('brat3Canvas');
const brat3Ctx = brat3Canvas.getContext('2d');

function setBrat3Blur(blur, btn) {
  brat3State.blur = blur;
  document.querySelectorAll('#page-brat3 .blur-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); generateBrat3();
}

function wrapTextBrat3(ctx, text, maxWidth, fontSize) {
  ctx.font = `${fontSize}px 'Arial Narrow', Arial, sans-serif`;
  const words = text.split(' '); const lines = []; let cur = '';
  for (const word of words) {
    const test = cur ? cur + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && cur) { lines.push(cur); cur = word; } else { cur = test; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function measureWordBrat3(ctx, word, fontSize) { ctx.font = `${fontSize}px 'Arial Narrow', Arial, sans-serif`; return ctx.measureText(word).width; }
function drawCenteredTextBrat3(ctx, text, centerX, y, fontSize) {
  ctx.font = `${fontSize}px 'Arial Narrow', Arial, sans-serif`;
  const totalW = ctx.measureText(text).width;
  ctx.fillText(text, centerX - totalW / 2, y);
}

function generateBrat3() {
  const topText = document.getElementById('brat3Top').value || 'bego tolol';
  const midText = document.getElementById('brat3Mid').value || 'anak hebat';
  const bottomText = document.getElementById('brat3Bot').value || 'goblok banget';
  const blurAmount = brat3State.blur;
  const size = 1000; const padding = 40; const lineGap = 6; const stackGapTop = 4; const stackGapBottom = 40;
  const maxWidth = size - padding * 2; const maxHeight = size - padding * 2;
  const OUTER_START_SIZE = 200; const MID_START_SIZE = 340; const centerX = size / 2;
  brat3Ctx.fillStyle = '#ffffff'; brat3Ctx.fillRect(0, 0, size, size);
  brat3Ctx.textAlign = 'left'; brat3Ctx.textBaseline = 'top';

  function computeLayout(outerSize, midSize) {
    const topLines = wrapTextBrat3(brat3Ctx, topText, maxWidth, outerSize);
    const bottomLines = wrapTextBrat3(brat3Ctx, bottomText, maxWidth, outerSize);
    const topLongest = Math.max(...topText.split(' ').map(w => measureWordBrat3(brat3Ctx, w, outerSize)));
    const bottomLongest = Math.max(...bottomText.split(' ').map(w => measureWordBrat3(brat3Ctx, w, outerSize)));
    const midLines = wrapTextBrat3(brat3Ctx, midText, maxWidth, midSize);
    const midLongest = Math.max(...midText.split(' ').map(w => measureWordBrat3(brat3Ctx, w, midSize)));
    const topH = topLines.length * (outerSize + lineGap) - lineGap;
    const midH = midLines.length * (midSize + lineGap) - lineGap;
    const bottomH = bottomLines.length * (outerSize + lineGap) - lineGap;
    const totalH = topH + stackGapTop + midH + stackGapBottom + bottomH;
    const fits = topLongest <= maxWidth && bottomLongest <= maxWidth && midLongest <= maxWidth && totalH <= maxHeight;
    return { fits, topLines, midLines, bottomLines, topH, midH, bottomH, totalH };
  }

  let outerSize = OUTER_START_SIZE; let midSize = MID_START_SIZE;
  let layout = computeLayout(outerSize, midSize);
  while (!layout.fits && outerSize > 6) { outerSize -= 2; midSize -= Math.round(2 * (MID_START_SIZE / OUTER_START_SIZE)); layout = computeLayout(outerSize, midSize); }
  const { topLines, midLines, bottomLines, topH, midH, bottomH, totalH } = layout;

  brat3Ctx.save();
  if (blurAmount > 0) brat3Ctx.filter = `blur(${blurAmount}px)`;
  let cursorY = (size - totalH) / 2;
  brat3Ctx.fillStyle = '#dadada';
  let y = cursorY;
  for (const line of topLines) { drawCenteredTextBrat3(brat3Ctx, line, centerX, y, outerSize); y += outerSize + lineGap; }
  cursorY += topH + stackGapTop;
  brat3Ctx.fillStyle = '#000000'; y = cursorY;
  for (const line of midLines) { drawCenteredTextBrat3(brat3Ctx, line, centerX, y, midSize); y += midSize + lineGap; }
  cursorY += midH + stackGapBottom;
  brat3Ctx.fillStyle = '#dadada'; y = cursorY;
  for (const line of bottomLines) { drawCenteredTextBrat3(brat3Ctx, line, centerX, y, outerSize); y += outerSize + lineGap; }
  brat3Ctx.restore();

  const statusEl = document.getElementById('brat3Status');
  if (statusEl) { statusEl.textContent = 'Gambar berhasil di-generate!'; statusEl.className = 'status-bar success'; setTimeout(() => { statusEl.textContent = 'Siap generate lagi.'; statusEl.className = 'status-bar'; }, 2000); }
}

function downloadBrat3() {
  brat3Canvas.toBlob(function(blob) {
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `brat3-${Date.now()}.png`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, 'image/png');
}

// ===== FAKE DANA =====
const danaCanvas = document.getElementById('danaCanvas');
const danaCtx = danaCanvas.getContext('2d');
let danaBgImage = null, danaEyeImage = null;

document.getElementById('danaBg').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('danaBgName').textContent = file.name;
    const reader = new FileReader();
    reader.onload = function(event) { const img = new Image(); img.onload = () => { danaBgImage = img; generateFakeDana(); }; img.src = event.target.result; };
    reader.readAsDataURL(file);
  }
});
document.getElementById('danaEye').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('danaEyeName').textContent = file.name;
    const reader = new FileReader();
    reader.onload = function(event) { const img = new Image(); img.onload = () => { danaEyeImage = img; generateFakeDana(); }; img.src = event.target.result; };
    reader.readAsDataURL(file);
  }
});

async function generateFakeDana() {
  const statusEl = document.getElementById('danaStatus'); statusEl.textContent = 'Generating...'; statusEl.className = 'status-bar';
  const amount = document.getElementById('danaAmount').value.trim() || '50.000';
  if (!danaBgImage) {
    try {
      const img = new Image(); img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = 'https://raw.githubusercontent.com/ryyntwx/Image-rinn/refs/heads/main/fkedana.png'; });
      danaBgImage = img;
    } catch (e) {
      danaCtx.fillStyle = '#008ceb'; danaCtx.fillRect(0, 0, danaCanvas.width, danaCanvas.height);
      danaCtx.fillStyle = '#fff'; danaCtx.font = 'bold 40px "Plus Jakarta Sans", sans-serif'; danaCtx.textAlign = 'center';
      danaCtx.fillText('DANA', danaCanvas.width / 2, danaCanvas.height / 2 - 20);
      danaCtx.font = '20px "Plus Jakarta Sans", sans-serif'; danaCtx.fillText('Upload background untuk hasil terbaik', danaCanvas.width / 2, danaCanvas.height / 2 + 20);
      statusEl.textContent = 'Background default gagal dimuat. Upload manual.'; statusEl.className = 'status-bar error'; return;
    }
  }
  if (!danaEyeImage) {
    try {
      const img = new Image(); img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = 'https://raw.githubusercontent.com/ryyntwx/Image-rinn/refs/heads/main/IMG-20260726-WA1031.jpg'; });
      danaEyeImage = img;
    } catch (e) { danaEyeImage = null; }
  }
  danaCtx.clearRect(0, 0, danaCanvas.width, danaCanvas.height);
  danaCtx.drawImage(danaBgImage, 0, 0, danaCanvas.width, danaCanvas.height);
  const valX = 138, valY = 52, maxFontSize = 37, eyeGap = 7, eyeScale = 1.3;
  let currentFontSize = maxFontSize;
  const maxAllowedWidth = danaCanvas.width - valX - 100;
  danaCtx.font = `600 ${currentFontSize}px "Plus Jakarta Sans", sans-serif`;
  let textWidth = danaCtx.measureText(amount).width;
  while (textWidth > maxAllowedWidth && currentFontSize > 16) { currentFontSize -= 2; danaCtx.font = `600 ${currentFontSize}px "Plus Jakarta Sans", sans-serif`; textWidth = danaCtx.measureText(amount).width; }
  danaCtx.fillStyle = '#FFFFFF'; danaCtx.textAlign = 'left'; danaCtx.textBaseline = 'top';
  danaCtx.fillText(amount, valX, valY);
  if (danaEyeImage) {
    const eyeHeight = currentFontSize * eyeScale; const eyeWidth = (danaEyeImage.width / danaEyeImage.height) * eyeHeight;
    const eyeX = valX + textWidth + eyeGap; const eyeY = valY + (currentFontSize - eyeHeight) / 2;
    danaCtx.drawImage(danaEyeImage, eyeX, eyeY, eyeWidth, eyeHeight);
  }
  statusEl.textContent = 'Fake DANA berhasil di-generate!'; statusEl.className = 'status-bar success';
  setTimeout(() => { statusEl.textContent = 'Siap generate lagi.'; statusEl.className = 'status-bar'; }, 2000);
}

function downloadFakeDana() {
  danaCanvas.toBlob(function(blob) {
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `fakedana-${Date.now()}.png`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, 'image/png');
}

// ===== FAKE OVO =====
const ovoCanvas = document.getElementById('ovoCanvas');
const ovoCtx = ovoCanvas.getContext('2d');
let ovoBgImage = null;

document.getElementById('ovoBg').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('ovoBgName').textContent = file.name;
    const reader = new FileReader();
    reader.onload = function(event) { const img = new Image(); img.onload = () => { ovoBgImage = img; generateFakeOvo(); }; img.src = event.target.result; };
    reader.readAsDataURL(file);
  }
});

function formatOvoAmount(input) {
  const digits = String(input).replace(/[^\d]/g, '') || '0';
  const normalized = digits.replace(/^0+(?=\d)/, '');
  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

async function generateFakeOvo() {
  const statusEl = document.getElementById('ovoStatus'); statusEl.textContent = 'Generating...'; statusEl.className = 'status-bar';
  const amountInput = document.getElementById('ovoAmount').value.trim() || '5000002828';
  const amountText = formatOvoAmount(amountInput);
  if (!ovoBgImage) {
    try {
      const img = new Image(); img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = 'https://raw.githubusercontent.com/Ditzzx-vibecoder/Assets/main/Image/file_0000000078bc71fa87da5cf26dc6c008.jpeg'; });
      ovoBgImage = img;
    } catch (e) {
      ovoCtx.fillStyle = '#4c3494'; ovoCtx.fillRect(0, 0, ovoCanvas.width, ovoCanvas.height);
      ovoCtx.fillStyle = '#fff'; ovoCtx.font = 'bold 40px "Plus Jakarta Sans", sans-serif'; ovoCtx.textAlign = 'center';
      ovoCtx.fillText('OVO', ovoCanvas.width / 2, ovoCanvas.height / 2 - 20);
      ovoCtx.font = '20px "Plus Jakarta Sans", sans-serif'; ovoCtx.fillText('Upload background untuk hasil terbaik', ovoCanvas.width / 2, ovoCanvas.height / 2 + 20);
      statusEl.textContent = 'Background default gagal dimuat. Upload manual.'; statusEl.className = 'status-bar error'; return;
    }
  }
  ovoCtx.clearRect(0, 0, ovoCanvas.width, ovoCanvas.height);
  ovoCtx.imageSmoothingEnabled = true;
  ovoCtx.drawImage(ovoBgImage, 0, 0, ovoCanvas.width, ovoCanvas.height);
  ovoCtx.fillStyle = '#FFFFFF'; ovoCtx.textAlign = 'left'; ovoCtx.textBaseline = 'alphabetic';
  ovoCtx.font = `800 20px "Plus Jakarta Sans", sans-serif`; ovoCtx.fillText('Rp', 61, 368);
  ovoCtx.font = `800 28px "Plus Jakarta Sans", sans-serif`; ovoCtx.fillText(amountText, 94, 371);
  statusEl.textContent = 'Fake OVO berhasil di-generate!'; statusEl.className = 'status-bar success';
  setTimeout(() => { statusEl.textContent = 'Siap generate lagi.'; statusEl.className = 'status-bar'; }, 2000);
}

function downloadFakeOvo() {
  ovoCanvas.toBlob(function(blob) {
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `fakeovo-${Date.now()}.png`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, 'image/png');
}

// ===== TIKTOK DOWNLOADER =====
function formatNumber(n) {
  if (!n) return '0';
  n = Number(n);
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return String(n);
}

async function fetchTiktok() {
  const url = document.getElementById('tiktokUrl').value.trim();
  if (!url) { alert('Masukkan URL TikTok dulu!'); return; }

  const loading = document.getElementById('loadingOverlay');
  const resultCard = document.getElementById('resultCard');
  const btn = document.getElementById('tiktokBtn');

  loading.classList.add('active');
  btn.disabled = true;
  btn.textContent = 'Memproses...';

  try {
    const response = await fetch(`/api/route?url=${encodeURIComponent(url)}`);
    const data = await response.json();

    if (data.error) throw new Error(data.error);

    document.getElementById('resultName').textContent = data.username || 'Unknown';
    document.getElementById('resultUsername').textContent = '@' + (data.username || 'unknown');
    document.getElementById('resultTitle').textContent = data.username || 'No title';
    document.getElementById('statLikes').textContent = formatNumber(data.likes);
    document.getElementById('statComments').textContent = formatNumber(data.comments);
    document.getElementById('statShares').textContent = formatNumber(data.shares);
    document.getElementById('statDuration').textContent = data.duration || '0s';

    document.getElementById('resultAvatar').style.display = 'none';

    const slidesContainer = document.getElementById('slidesContainer');
    const videoPreview = document.getElementById('videoPreview');
    const downloadActions = document.getElementById('downloadActions');

    slidesContainer.innerHTML = '';
    videoPreview.style.display = 'none';
    downloadActions.style.display = 'none';

    if (data.type === 'photo' && data.slides && data.slides.length > 0) {
      slidesContainer.className = 'slides-grid';
      slidesContainer.style.display = 'grid';
      data.slides.forEach((slide, idx) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'slide-item';
        slideDiv.innerHTML = `<img src="${slide.url}" alt="slide ${idx + 1}"><div class="slide-num">${idx + 1}</div>`;
        slidesContainer.appendChild(slideDiv);
      });
    } else {
      videoPreview.style.display = 'block';
      if (data.downloads && data.downloads.nowm && data.downloads.nowm.length > 0) {
        document.getElementById('resultCover').src = data.downloads.nowm[0];
      }
    }

    if (data.downloads && (data.downloads.nowm.length > 0 || data.downloads.wm.length > 0)) {
      downloadActions.style.display = 'flex';
      const btnNoWm = document.getElementById('btnNoWm');
      const btnWm = document.getElementById('btnWm');
      const btnMusic = document.getElementById('btnMusic');

      if (data.downloads.nowm.length > 0) { btnNoWm.href = data.downloads.nowm[0]; btnNoWm.style.display = 'inline-flex'; } else { btnNoWm.style.display = 'none'; }
      if (data.downloads.wm.length > 0) { btnWm.href = data.downloads.wm[0]; btnWm.style.display = 'inline-flex'; } else { btnWm.style.display = 'none'; }
      if (data.mp3 && data.mp3.length > 0) { btnMusic.href = data.mp3[0]; btnMusic.style.display = 'inline-flex'; } else { btnMusic.style.display = 'none'; }
    }

    resultCard.classList.add('visible');
    gsap.fromTo(resultCard, { y: 40, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" });

    if (window.innerWidth < 900) {
      setTimeout(() => { resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
    }
  } catch (err) {
    alert('Error: ' + err.message);
    console.error(err);
  } finally {
    loading.classList.remove('active');
    btn.disabled = false;
    btn.textContent = 'Ambil Video';
  }
}

document.getElementById('tiktokUrl').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') fetchTiktok();
});

// ===== INIT =====
updateKkjCard();
setTimeout(() => { initBratVideoPreview(); generateBrat3(); generateFakeDana(); generateFakeOvo(); }, 500);