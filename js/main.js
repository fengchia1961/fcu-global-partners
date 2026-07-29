// ---------- static data ----------
// SCHOOLS_DATA is provided globally by data/schools-data.js, loaded via a
// plain <script> tag before this file (not an ES module import) so the
// page also works when opened directly from disk via file://.

const CONTINENT_META = {
  americas: { zh: '美洲', en: 'Americas', color: 'oklch(68% 0.15 40)', lon: -100, lat: 40 },
  europe:   { zh: '歐洲', en: 'Europe',   color: 'oklch(68% 0.13 85)', lon: 14, lat: 50 },
  china:    { zh: '大陸地區', en: 'Mainland China', color: 'oklch(68% 0.13 12)', lon: 104, lat: 34 },
  asia:     { zh: '亞洲', en: 'Asia',     color: 'oklch(62% 0.13 150)', lon: 128, lat: 12 },
  oceania:  { zh: '大洋洲', en: 'Oceania', color: 'oklch(62% 0.13 210)', lon: 134, lat: -25 },
  africa:   { zh: '非洲', en: 'Africa',   color: 'oklch(62% 0.13 290)', lon: -6, lat: 31 },
};

function keyForContinent(name) {
  if (name.includes('美洲')) return 'americas';
  if (name.includes('歐洲')) return 'europe';
  if (name.includes('大陸')) return 'china';
  if (name.includes('大洋洲')) return 'oceania';
  if (name.includes('非洲')) return 'africa';
  if (name.includes('亞洲')) return 'asia';
  return 'other';
}

const SAP_YEARS = ['大一', '大二', '大三', '大四', '碩博士'];

const SAP_TRACKS = [
  {
    id: 'preflight', name: '行前準備',
    bg: 'oklch(75% 0.13 85)', tint: 'oklch(94% 0.05 85)', dark: 'oklch(48% 0.12 80)',
    items: [
      { id: 'prep', name: '行前四大準備', start: 1, end: 2, term: '行前準備', window: '各學系', desc: '出發前先養成四種能力：多元文化生活適應能力、外語溝通能力、跨文化合作能力、學系基礎專業知識。' },
    ],
  },
  {
    id: 'pro', name: '專業培育',
    bg: 'oklch(72% 0.15 60)', tint: 'oklch(93% 0.05 70)', dark: 'oklch(45% 0.13 55)',
    items: [
      { id: 'dual', name: '雙聯學制（學位）', start: 2, end: 4, term: '長期交流', window: '系所、國際處', desc: '同時取得逢甲與海外姐妹校兩張學位證書，例如 2+2 國際雙學士。' },
      { id: 'exch', name: '交換學生（學位）', start: 2, end: 4, term: '長期交流', window: '系所、國際處', desc: '赴簽有交換合約的姐妹校交換一學期至一年，學分可採認回逢甲。' },
      { id: 'intern', name: '海外實習', start: 2, end: 4, term: '短期交流', window: '系所、學務處', desc: '利用寒暑假或學期期間赴海外企業與機構實習，累積國際職場經驗。' },
      { id: 'mobileTeach', name: '海外移地教學', start: 3, end: 4, term: '短期交流', window: '系所', desc: '跟著課程一起出國，短期移地上課、參訪與實作。' },
      { id: 'comp', name: '國際競賽', start: 2, end: 4, term: '短期交流', window: '系所', desc: '組隊參加國際競賽，把你的作品帶上世界舞台。' },
      { id: 'conf', name: '國際會議', start: 2, end: 4, term: '短期交流', window: '系所', desc: '參與國際研討會與論壇，練習用世界的語言發表與交流。' },
    ],
  },
  {
    id: 'soc', name: '社會參與',
    bg: 'oklch(66% 0.1 185)', tint: 'oklch(93% 0.04 185)', dark: 'oklch(40% 0.09 190)',
    items: [
      { id: 'usr', name: '社會參與', start: 1, end: 3, term: '短期交流', window: '社會創新學院', desc: '參與跨國社會創新專案，用行動回應真實世界的議題。' },
      { id: 'service', name: '服務學習－國際服務', start: 1, end: 3, term: '短期交流', window: '系所', desc: '把志工服務帶到海外，在服務中學習跨文化合作。' },
      { id: 'localIntl', name: '在台灣發生的國際活動', start: 1, end: 3, term: '短期交流', window: '系所', desc: '不出國也能國際化：接待國際生、參與在台舉辦的國際活動。' },
    ],
  },
  {
    id: 'cul', name: '文化探索・外語溝通',
    bg: 'oklch(58% 0.12 245)', tint: 'oklch(93% 0.04 245)', dark: 'oklch(40% 0.1 250)',
    items: [
      { id: 'shortStudy', name: '海外短期學習（語文、專業）', start: 1, end: 4, term: '短期交流', window: '國際處', desc: '寒暑假赴海外學語文或修專業課程，是最容易入門的第一步。' },
      { id: 'keyPartner', name: '海外重點合作學校短期學習', start: 2, end: 4, term: '短期交流', window: '國際處', desc: '到普渡、昆士蘭等重點合作學校短期研修，體驗世界名校課堂。' },
      { id: 'youngFly', name: '「Young飛全球行動計畫」', start: 1, end: 3, term: '短期交流', window: '通識教育中心', desc: '由學校輔導提案，自組團隊赴海外連結國際組織、執行行動計畫。' },
    ],
  },
];

const STORY_ITEMS = [
  { tag: '國際交換・南韓成均館大學', name: '財金系 高昕慈', blurb: '把握前三年打好語言與學分基礎，才能無後顧之憂地在大四整年出國交換。', photo: './assets/story-korea-exchange.jpg', url: 'https://www.fcu.edu.tw/share/fina006/' },
  { tag: '2+2 雙學士・美國普渡大學', name: '電機資訊雙學士 陳證凱', blurb: '同時取得逢甲與普渡大學雙學位，形容這是「不會後悔的選擇」。', photo: './assets/story-purdue-2plus2.jpg', url: 'https://www.youtube.com/watch?v=GQEyrP1irqw' },
  { tag: '學生分享', name: '資訊工程系 林雨杭', blurb: '大學只有一次，用力去做每一件事吧！', photo: './assets/story-iecs014.jpg', url: 'https://www.fcu.edu.tw/share/iecs014/' },
];

const PARTNER_SCHOOLS = [
  { name: '澳洲昆士蘭大學', en: 'The University of Queensland', desc: '澳洲八大名校之一，坐落布里斯本，2025 年於逢甲設立台灣合作基地。', url: 'https://www.uq.edu.au/' },
  { name: '美國普渡大學', en: 'Purdue University', desc: '美國十大聯盟名校，工程與航太領域享譽全球，電機資訊雙學士合作校。', url: 'https://www.purdue.edu/' },
  { name: '澳洲蒙納許大學', en: 'Monash University', desc: '澳洲規模最大的大學之一，商學院獲三皇冠認證，全球排名長年領先。', url: 'https://www.monash.edu/' },
  { name: '澳洲新南威爾斯大學', en: 'UNSW Sydney', desc: '澳洲八大名校，坐落雪梨，工程與商學領域研究實力位居世界前列。', url: 'https://www.unsw.edu.au/' },
  { name: '澳洲墨爾本皇家理工大學', en: 'RMIT University', desc: '澳洲頂尖工程與設計學府，坐落墨爾本市中心，以創新與產業鏈結聞名。', url: 'https://www.rmit.edu.au/' },
  { name: '美國加州聖荷西州立大學', en: 'San José State University', desc: '位於矽谷心臟地帶，鄰近科技巨頭總部，商管與資訊科系實習資源豐富。', url: 'https://www.sjsu.edu/' },
  { name: '美國加州舊金山州立大學', en: 'San Francisco State University', desc: '座落舊金山灣區，多元文化氛圍濃厚，商業與傳播學程廣受歡迎。', url: 'https://www.sfsu.edu/' },
];

const NEWS_ITEMS = [
  {
    date: '2026.07.23',
    title: '首赴希臘愛琴海！建築專業學院三度攜手英國AA建築聯盟學院辦國際工作營',
    desc: '建築專業學院與英國AA建築聯盟學院合作邁入第三年，7月2日至12日於希臘愛琴海群島展開兩週田野創作，並與雅典科技大學建築系正式展開學術交流。',
    url: 'https://www.fcu.edu.tw/news/2026072301/',
    photo: './assets/news-greece.jpg',
  },
  {
    date: '2026.07.22',
    title: '與義大利杜林理工大學合辦首屆資安暨微電子國際暑期學校',
    desc: '7月6日至10日，9名逢甲資訊電機學院學生與27名義大利學生共同參與，近距離參觀義大利首部造價約100萬歐元的IQM五位元超導量子電腦。',
    url: 'https://www.fcu.edu.tw/news/2026072202/',
    photo: './assets/news-turin.jpg',
  },
  {
    date: '2026.07.09',
    title: '逢甲×九州大學雙邊國際跨域交流工作坊 簽署雙聯碩士合作意向書',
    desc: '工程與科學學院院長王啟昌率10位師長、21位學生赴日本九州大學，展開三天跨域交流工作坊，深化長達13年的材料領域合作淵源。',
    url: 'https://www.fcu.edu.tw/news/2026070901/',
    photo: './assets/news-kyushu.jpg',
  },
  {
    date: '2026.03.23',
    title: '深化台澳高教合作 澳洲昆士蘭大學「UQ INFO DAY 2026」逢甲登場',
    desc: '全球前50強、澳洲八大名校昆士蘭大學年度留學盛事再度登場，是 UQ Global Connect–Taiwan 基地成立後中部地區唯一的官方資訊日。',
    url: 'https://www.fcu.edu.tw/news/2026032303/',
    photo: './assets/news-uq-infoday.jpg',
  },
  {
    date: '2025.08.21',
    title: '跨文化洗禮！建築專業學院學生赴美、印實習體驗多元設計語言',
    desc: '7位學生透過教育部「學海築夢」計畫，分赴美國與印度執行建築細部結構隔熱材料應用與設計實務實習，直接接軌國際職場。',
    url: 'https://www.fcu.edu.tw/news/2025082104/',
    photo: './assets/news-india-architecture.jpg',
  },
  {
    date: '2025.08.14',
    title: '逢甲學生於葡萄牙 2025 EIA 創業高峰會抱回最大獎與 Top Team 雙料佳績',
    desc: '三週高強度國際創業挑戰匯聚全球30多所頂尖大學、350多名學生，由45位業界導師全程指導，逢甲團隊在激烈競爭中脫穎而出。',
    url: 'https://www.fcu.edu.tw/news/2025081401/',
    photo: './assets/news-eia-porto.jpg',
  },
  {
    date: '2025.08.14',
    title: '逢甲學子跨海築夢 新南向計畫深入泰北實習與公益並行',
    desc: '16位學生在兩位教授帶領下遠赴泰國近兩個月，落實教育部新南向學海築夢精神，將永續理念與人文關懷帶入泰北校園與社區。',
    url: 'https://www.fcu.edu.tw/news/2025081403/',
    photo: './assets/news-thailand.jpg',
  },
  {
    date: '2025.07.24',
    title: '跨越萬里遠赴西非 六位師生展開布吉納法索永續之旅',
    desc: '土木、電子、都市計畫與電機工程學系五位學生跨越逾一萬公里抵達瓦加杜古，展開為期一個月的海外實習，推動環保技術與農村發展。',
    url: 'https://www.fcu.edu.tw/news/2025072401/',
    photo: './assets/news-burkina.jpg',
  },
];

const SITE_NAV_ITEMS = [
  { label: '招生', url: 'https://www.fcu.edu.tw/apply/' },
  { label: '逢甲挺你 跨域學習', url: 'https://focus.fcu.edu.tw/cross/' },
  { label: '蘋果WWDC-Swift學生挑戰賽 逢甲六度登榜', url: 'https://focus.fcu.edu.tw/wwdc/' },
  { label: '國科會大專生計畫 逢甲私校第一', url: 'https://focus.fcu.edu.tw/csrc/' },
  { label: '逢甲大學共善樓', url: 'https://focus.fcu.edu.tw/virtuosihall' },
  { label: '看得見、摸得到的AI', url: 'https://focus.fcu.edu.tw/artificialintelligence/' },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- nav ----------

function initNav() {
  const btn = document.getElementById('hamburgerBtn');
  const menu = document.getElementById('mobileMenu');
  const setOpen = (open) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(menu.hidden));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

// ---------- continents (map + accordion + panel) ----------

function buildContinents() {
  return SCHOOLS_DATA.map((c) => {
    const key = keyForContinent(c.continent);
    const meta = CONTINENT_META[key] || { zh: c.continent, color: 'oklch(68% 0.13 0)', lon: 0, lat: 0 };
    const countries = c.countries
      .map((country) => ({
        name: country.country_or_region,
        schools: country.schools.map((s) => ({ zh: s.zh, en: s.en })),
      }))
      .filter((country) => country.schools.length > 0);
    const count = countries.reduce((sum, co) => sum + co.schools.length, 0);
    const countryUnit = key === 'china' ? '國家／地區' : '國家';
    return { id: key, zh: meta.zh, en: meta.en, color: meta.color, lon: meta.lon, lat: meta.lat, count, countryCount: countries.length, countryUnit, countries };
  }).filter((c) => c.count > 0);
}

const mapState = {
  continents: [],
  selectedContinent: null,
  mobileOpen: {},
};

function renderLegend() {
  const legend = document.getElementById('legend');
  legend.innerHTML = mapState.continents.map((c) => `
    <div class="fcu-legend-item">
      <div class="fcu-legend-swatch" style="background:${c.color}"></div>${esc(c.zh)}
    </div>
  `).join('');
}

function renderPins() {
  const wrap = document.getElementById('continentPins');
  wrap.innerHTML = mapState.continents.map((c) => `
    <button class="fcu-pin" data-key="${c.id}" aria-label="${esc(c.zh)}">
      <div class="fcu-pin-badge" style="background:${c.color}; box-shadow:0 6px 16px -4px ${c.color};">${c.count}</div>
      <div class="fcu-pin-label">${esc(c.zh)}</div>
    </button>
  `).join('');
  wrap.querySelectorAll('.fcu-pin').forEach((btn) => {
    btn.addEventListener('click', () => openPanel(btn.dataset.key));
  });
}

function renderAccordion() {
  const wrap = document.getElementById('accordion');
  wrap.innerHTML = mapState.continents.map((c) => {
    const open = !!mapState.mobileOpen[c.id];
    return `
    <div class="fcu-accordion-item">
      <button class="fcu-accordion-toggle" data-key="${c.id}">
        <div class="fcu-accordion-toggle-left">
          <div class="fcu-accordion-swatch" style="background:${c.color}"></div>
          <div class="fcu-accordion-title">${esc(c.zh)}</div>
        </div>
        <div class="fcu-accordion-toggle-right">
          <div class="fcu-accordion-count">${c.count} 校</div>
          <div class="fcu-accordion-chevron">${open ? '︿' : '﹀'}</div>
        </div>
      </button>
      ${open ? `<div class="fcu-accordion-body">${c.countries.map((country) => `
        <div class="fcu-accordion-country">
          <div class="fcu-accordion-country-name">${esc(country.name)}</div>
          <div class="fcu-accordion-school-list">${country.schools.map((s) => `
            <div class="fcu-accordion-school">
              <span class="fcu-panel-school-mark">·</span>
              <span class="fcu-panel-school-name">${esc(s.zh)}</span>
            </div>
          `).join('')}</div>
        </div>
      `).join('')}</div>` : ''}
    </div>
  `;
  }).join('');
  wrap.querySelectorAll('.fcu-accordion-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      mapState.mobileOpen[key] = !mapState.mobileOpen[key];
      renderAccordion();
    });
  });
}

function openPanel(key) {
  mapState.selectedContinent = key;
  const c = mapState.continents.find((x) => x.id === key);
  if (!c) return;
  document.getElementById('panelTitle').textContent = c.zh;
  document.getElementById('panelTitle').style.color = c.color;
  document.getElementById('panelMeta').textContent = c.id === 'china'
    ? `${c.count} 所學校`
    : `${c.count} 所學校・${c.countryCount} 個${c.countryUnit}`;
  document.getElementById('panelCountries').innerHTML = c.countries.map((country) => `
    <div class="fcu-panel-country">
      <div class="fcu-panel-country-name">${esc(country.name)}</div>
      <div class="fcu-panel-school-list">${country.schools.map((s) => `
        <div class="fcu-panel-school">
          <span class="fcu-panel-school-mark">·</span>
          <span class="fcu-panel-school-name">${esc(s.zh)}</span>
        </div>
      `).join('')}</div>
    </div>
  `).join('');
  document.getElementById('panelOverlay').classList.add('open');
}

function closePanel() {
  mapState.selectedContinent = null;
  document.getElementById('panelOverlay').classList.remove('open');
}

function initPanel() {
  document.getElementById('panelOverlay').addEventListener('click', closePanel);
  document.getElementById('panel').addEventListener('click', (e) => e.stopPropagation());
  document.getElementById('panelClose').addEventListener('click', closePanel);
}

// ---------- globe ----------

const globe = {
  canvas: null,
  ctx: null,
  rings: [],
  lam: -100,
  tilt: 18,
  dragging: false,
  resumeAt: 0,
  lastX: 0,
  lastY: 0,
  visible: true,
  frameToggle: false,
  raf: null,
};

function project(lon, lat, R) {
  const d = Math.PI / 180;
  const phi = lat * d, lam0 = globe.lam * d, phi0 = globe.tilt * d, l = lon * d;
  const cosc = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(l - lam0);
  const x = R * Math.cos(phi) * Math.sin(l - lam0);
  const y = R * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(l - lam0));
  return { x, y, visible: cosc > 0, cosc };
}

function strokePath(ctx, cx, cy, R, pts, style, width) {
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.beginPath();
  let pen = false;
  for (const [lon, lat] of pts) {
    const p = project(lon, lat, R);
    if (p.visible) {
      const sx = cx + p.x, sy = cy - p.y;
      if (pen) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      pen = true;
    } else {
      pen = false;
    }
  }
  ctx.stroke();
}

function strokeRing(ctx, cx, cy, R, lons, lats) {
  ctx.beginPath();
  let pen = false;
  for (let i = 0; i < lons.length; i++) {
    const p = project(lons[i], lats[i], R);
    if (p.visible) {
      const sx = cx + p.x, sy = cy - p.y;
      if (pen) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      pen = true;
    } else {
      pen = false;
    }
  }
  ctx.stroke();
}

function renderGlobe() {
  const canvas = globe.canvas;
  if (!canvas) return;
  const ctx = globe.ctx;
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, R = W / 2 - 40;
  ctx.clearRect(0, 0, W, H);

  const grad = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.55, R * 0.15, cx, cy, R * 1.15);
  grad.addColorStop(0, '#EAF3FC');
  grad.addColorStop(0.55, '#A9CCEF');
  grad.addColorStop(1, '#4A7FC0');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(45,85,140,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const grat = 'rgba(255,255,255,0.38)';
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = [];
    for (let lat = -85; lat <= 85; lat += 4) pts.push([lon, lat]);
    strokePath(ctx, cx, cy, R, pts, grat, 0.7);
  }
  for (let lat = -60; lat <= 80; lat += 20) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 4) pts.push([lon, lat]);
    strokePath(ctx, cx, cy, R, pts, grat, 0.7);
  }

  if (globe.rings.length) {
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 1.15;
    for (const ring of globe.rings) {
      strokeRing(ctx, cx, cy, R, ring.lons, ring.lats);
    }
  }
  ctx.restore();

  const scale = canvas.clientWidth ? canvas.clientWidth / W : 1;
  for (const c of mapState.continents) {
    const el = document.querySelector(`.fcu-pin[data-key="${c.id}"]`);
    if (!el) continue;
    const p = project(c.lon, c.lat, R);
    if (p.visible && p.cosc > 0.12) {
      el.style.display = 'flex';
      el.style.left = (cx + p.x) * scale + 'px';
      el.style.top = (cy - p.y) * scale + 'px';
      el.style.opacity = Math.min(1, p.cosc * 2.5);
    } else {
      el.style.display = 'none';
    }
  }

  const homePin = document.getElementById('homePin');
  if (homePin) {
    const hp = project(120.65, 24.18, R);
    if (hp.visible && hp.cosc > 0.1) {
      homePin.style.display = 'flex';
      homePin.style.left = (cx + hp.x) * scale + 'px';
      homePin.style.top = (cy - hp.y) * scale + 'px';
      homePin.style.opacity = Math.min(1, hp.cosc * 2.5);
    } else {
      homePin.style.display = 'none';
    }
  }

  const lonReadout = document.getElementById('lonReadout');
  if (lonReadout) {
    let lon0 = ((-globe.lam % 360) + 540) % 360 - 180;
    lonReadout.textContent = 'LAT: ' + Math.round(globe.tilt) + '  LON: ' + Math.round(-lon0);
  }
}

function rafTick() {
  globe.raf = requestAnimationFrame(rafTick);
  if (!globe.visible) return;
  globe.frameToggle = !globe.frameToggle;
  if (globe.frameToggle && !globe.dragging) return; // ~30fps when idle, 60fps while dragging
  if (!globe.dragging && Date.now() > globe.resumeAt) globe.lam += 0.44;
  renderGlobe();
}

function initGlobe() {
  const canvas = document.getElementById('globeCanvas');
  globe.canvas = canvas;
  globe.ctx = canvas.getContext('2d');

  canvas.addEventListener('pointerdown', (e) => {
    globe.dragging = true;
    canvas.classList.add('dragging');
    globe.lastX = e.clientX; globe.lastY = e.clientY;
    if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!globe.dragging) return;
    globe.lam -= (e.clientX - globe.lastX) * 0.35;
    globe.tilt = Math.max(-55, Math.min(55, globe.tilt + (e.clientY - globe.lastY) * 0.25));
    globe.lastX = e.clientX; globe.lastY = e.clientY;
  });
  const endDrag = () => {
    if (!globe.dragging) return;
    globe.dragging = false;
    canvas.classList.remove('dragging');
    globe.resumeAt = Date.now() + 2500;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  const io = new IntersectionObserver((entries) => {
    globe.visible = entries[0].isIntersecting;
  });
  io.observe(canvas);

  // WORLD_COASTLINES is provided globally by data/world-coastlines.js (a plain
  // <script>, not fetched) so this also works when opened via file://.
  if (typeof WORLD_COASTLINES !== 'undefined') {
    globe.rings = WORLD_COASTLINES.map(([lons, lats]) => ({
      lons: Float32Array.from(lons),
      lats: Float32Array.from(lats),
    }));
  }

  globe.raf = requestAnimationFrame(rafTick);
}

// ---------- SAP boarding-pass timeline ----------

const sapState = {
  filter: (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 900px)').matches) ? 'pro' : 'all',
  selected: null,
};

function buildSapChips() {
  const chips = [{ id: 'all', label: '全部路徑', color: 'oklch(40% 0.03 40)' }]
    .concat(SAP_TRACKS.map((t) => ({ id: t.id, label: t.name, color: t.bg })));
  return chips.map((c) => ({
    id: c.id,
    label: c.label,
    bg: sapState.filter === c.id ? c.color : 'white',
    fg: sapState.filter === c.id ? 'white' : 'oklch(35% 0.02 40)',
  }));
}

function buildSapPasses() {
  let passes = [];
  for (const t of SAP_TRACKS) {
    if (sapState.filter !== 'all' && sapState.filter !== t.id) continue;
    for (const it of t.items) passes.push({ ...it, trackName: t.name, color: t.bg });
  }
  passes.sort((x, y) => x.start - y.start || x.end - y.end);
  return passes.map((p, i) => ({
    ...p,
    startLabel: SAP_YEARS[p.start - 1],
    endLabel: SAP_YEARS[p.end - 1],
    hint: p.term === '長期交流' ? 'LONG-TERM・一學期以上' : p.term === '短期交流' ? 'SHORT-TERM・寒暑假可' : 'PRE-FLIGHT・行前打底',
    open: sapState.selected === p.id,
    spineTop: i === 0 ? 'transparent' : 'var(--dash)',
    spineBottom: i === passes.length - 1 ? 'transparent' : 'var(--dash)',
  }));
}

function renderSap() {
  const chipsWrap = document.getElementById('sapChips');
  chipsWrap.innerHTML = buildSapChips().map((c) => `
    <button class="fcu-chip" data-id="${c.id}" style="background:${c.bg}; color:${c.fg};">${esc(c.label)}</button>
  `).join('');
  chipsWrap.querySelectorAll('.fcu-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      sapState.filter = btn.dataset.id;
      sapState.selected = null;
      renderSap();
    });
  });

  const passesWrap = document.getElementById('sapPasses');
  const passes = buildSapPasses();
  passesWrap.innerHTML = passes.map((p) => `
    <div class="fcu-pass-row">
      <div class="fcu-pass-spine">
        <div class="fcu-pass-spine-line" style="background:${p.spineTop}"></div>
        <div class="fcu-pass-spine-dot" style="background:${p.color}; box-shadow:0 0 0 2px ${p.color};"></div>
        <div class="fcu-pass-spine-line" style="background:${p.spineBottom}"></div>
      </div>
      <div class="fcu-pass-cell">
        <button class="fcu-pass" data-id="${p.id}">
          <div class="fcu-pass-stripe" style="background:${p.color};"></div>
          <div class="fcu-pass-body">
            <div class="fcu-pass-track" style="color:${p.color};">${p.trackName === p.term ? esc(p.trackName) : esc(p.trackName) + '・' + esc(p.term)}</div>
            <div class="fcu-pass-name">${esc(p.name)}</div>
            <div class="fcu-pass-route">
              <div class="fcu-num fcu-pass-year">${p.startLabel}</div>
              <div class="fcu-pass-flight">
                <div class="fcu-pass-flight-line"></div>
                <div class="fcu-pass-plane">✈</div>
                <div class="fcu-pass-flight-line"></div>
              </div>
              <div class="fcu-num fcu-pass-year">${p.endLabel}</div>
            </div>
          </div>
          <div class="fcu-pass-stub">
            <div class="fcu-pass-stub-label">GATE・申請窗口</div>
            <div class="fcu-pass-stub-window">${esc(p.window)}</div>
            <div class="fcu-pass-stub-hint" style="color:${p.color};">${esc(p.hint)}</div>
          </div>
        </button>
        ${p.open ? `<div class="fcu-pass-desc">${esc(p.desc)}</div>` : ''}
      </div>
    </div>
  `).join('');
  passesWrap.querySelectorAll('.fcu-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      sapState.selected = sapState.selected === id ? null : id;
      renderSap();
    });
  });
}

// ---------- news / stories / quick links ----------

function renderNews() {
  const wrap = document.getElementById('newsGrid');
  if (!wrap) return;
  wrap.innerHTML = NEWS_ITEMS.map((n) => `
    <a class="fcu-news-card" href="${esc(n.url)}" target="_blank" rel="noopener">
      ${n.photo
        ? `<div class="fcu-news-photo fcu-news-photo-img" style="background-image:url('${esc(n.photo)}')"></div>`
        : `<div class="fcu-news-photo"><div class="fcu-news-photo-text">照片佔位框<br>${esc(n.photoHint)}</div></div>`}
      <div class="fcu-news-body">
        <div class="fcu-news-date">${esc(n.date)}</div>
        <div class="fcu-news-title">${esc(n.title)}</div>
        <div class="fcu-news-desc">${esc(n.desc)}</div>
        <div class="fcu-news-link">閱讀全文 →</div>
      </div>
    </a>
  `).join('');
}

function initNewsCarousel() {
  const scroller = document.getElementById('newsGrid');
  const prevBtn = document.getElementById('newsPrev');
  const nextBtn = document.getElementById('newsNext');
  if (!scroller || !prevBtn || !nextBtn) return;

  const step = () => {
    const card = scroller.querySelector('.fcu-news-card');
    if (!card) return scroller.clientWidth * 0.8;
    const style = getComputedStyle(scroller);
    return card.getBoundingClientRect().width + parseFloat(style.gap || '20');
  };

  prevBtn.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));

  const updateArrows = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    prevBtn.disabled = scroller.scrollLeft <= 4;
    nextBtn.disabled = scroller.scrollLeft >= max - 4;
  };
  scroller.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
}

function renderStories() {
  document.getElementById('storyGrid').innerHTML = STORY_ITEMS.map((s) => {
    const tag = s.url ? 'a' : 'div';
    const linkAttrs = s.url ? `href="${esc(s.url)}" target="_blank" rel="noopener"` : '';
    return `
    <${tag} class="fcu-story-card" ${linkAttrs}>
      ${s.photo
        ? `<div class="fcu-story-photo fcu-story-photo-img" style="background-image:url('${esc(s.photo)}')"></div>`
        : `<div class="fcu-story-photo"><div class="fcu-story-photo-text">照片佔位框<br>${esc(s.photoHint)}</div></div>`}
      <div class="fcu-story-body">
        <div class="fcu-story-tag">${esc(s.tag)}</div>
        <div class="fcu-story-name">${esc(s.name)}</div>
        <div class="fcu-story-blurb">${esc(s.blurb)}</div>
      </div>
    </${tag}>
  `;
  }).join('');
}

function renderQuickLinks() {
  document.getElementById('quickLinks').innerHTML = SITE_NAV_ITEMS.map((n) => `
    <a class="fcu-quicklink" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.label)}</a>
  `).join('');
}

function renderPartnerSchools() {
  const wrap = document.getElementById('partnerSchools');
  if (!wrap) return;
  wrap.innerHTML = PARTNER_SCHOOLS.map((s) => `
    <a class="fcu-partner-card" href="${esc(s.url)}" target="_blank" rel="noopener">
      <div class="fcu-partner-name">${esc(s.name)}</div>
      <div class="fcu-partner-en">${esc(s.en)}</div>
      <div class="fcu-partner-desc">${esc(s.desc)}</div>
      <div class="fcu-partner-link">前往官網 →</div>
    </a>
  `).join('');
}

function initPartnerCarousel() {
  const scroller = document.getElementById('partnerSchools');
  const prevBtn = document.getElementById('partnerPrev');
  const nextBtn = document.getElementById('partnerNext');
  if (!scroller || !prevBtn || !nextBtn) return;

  const step = () => {
    const card = scroller.querySelector('.fcu-partner-card');
    if (!card) return scroller.clientWidth * 0.8;
    const style = getComputedStyle(scroller);
    return card.getBoundingClientRect().width + parseFloat(style.gap || '16');
  };

  prevBtn.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));

  const updateArrows = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    prevBtn.disabled = scroller.scrollLeft <= 4;
    nextBtn.disabled = scroller.scrollLeft >= max - 4;
  };
  scroller.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
}

// ---------- motion (GSAP) ----------
// Purely additive: if GSAP/ScrollTrigger failed to load (blocked, offline),
// every element is already visible via normal CSS, so we simply skip motion.

const MOTION_TARGETS_SELECTOR = '.fcu-eyebrow, .fcu-hero-title, .fcu-hero-sub, .fcu-hero-ctas > *, .fcu-stats-row > *, .fcu-hero-globe, .ed-head, #exchange .fcu-exchange-grid > div, #exchange .fcu-placeholder, #stories .fcu-stories-head, .fcu-pass-row, .fcu-partner-card, .fcu-news-card, .fcu-story-card, .fcu-quicklink, .fcu-footer-inner > *';

function initMotion() {
  const gsap = window.gsap;
  if (!gsap) return;
  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  try {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(MOTION_TARGETS_SELECTOR, { clearProps: 'all' });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.fcu-eyebrow', { autoAlpha: 0, y: 16, duration: 0.5 })
        .from('.fcu-hero-title', { autoAlpha: 0, y: 24, duration: 0.7 }, '-=0.3')
        .from('.fcu-hero-sub', { autoAlpha: 0, y: 16, duration: 0.6 }, '-=0.4')
        .from('.fcu-hero-ctas > *', { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.1 }, '-=0.35')
        .from('.fcu-stats-row > *', { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.1 }, '-=0.3')
        .from('.fcu-hero-globe', { autoAlpha: 0, y: 24, scale: 0.97, duration: 0.8 }, '-=0.6');

      if (!ScrollTrigger) return () => heroTl.kill();

      const singleReveals = [
        '#sap .ed-head',
        '#exchange .fcu-exchange-grid > div',
        '#exchange .fcu-placeholder',
        '#stories .fcu-stories-head',
      ];
      singleReveals.forEach((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });

      ['.fcu-pass-row', '.fcu-partner-card', '.fcu-news-card', '.fcu-story-card', '.fcu-quicklink'].forEach((sel) => {
        if (!document.querySelector(sel)) return;
        ScrollTrigger.batch(sel, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => gsap.from(batch, { autoAlpha: 0, y: 24, duration: 0.6, stagger: 0.08, ease: 'power2.out' }),
        });
      });

      gsap.from('.fcu-footer-inner > *', {
        autoAlpha: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.fcu-footer', start: 'top 95%', once: true },
      });

      // Large serif headlines swap in after the web font loads, reflowing the
      // page after ScrollTrigger already measured trigger positions — refresh
      // once fonts are ready so reveals fire where they visually should.
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
      }

      return () => {};
    });
  } catch (err) {
    // Setup failed partway through — don't leave anything stuck hidden from
    // a half-applied immediateRender start state.
    gsap.set(MOTION_TARGETS_SELECTOR, { clearProps: 'all' });
  }

  // Hard safety net independent of the cause: if anything is still invisible
  // once it's already on-screen after the page has settled, force it visible
  // rather than trusting ScrollTrigger got everything right everywhere.
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll(MOTION_TARGETS_SELECTOR).forEach((el) => {
        if (parseFloat(getComputedStyle(el).opacity) < 1) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            gsap.set(el, { clearProps: 'all' });
          }
        }
      });
    }, 3000);
  });
}

// ---------- init ----------

function initMap() {
  mapState.continents = buildContinents();
  renderLegend();
  renderPins();
  renderAccordion();
  initPanel();
  initGlobe();
}

initNav();
initMap();
renderSap();
renderPartnerSchools();
initPartnerCarousel();
renderNews();
initNewsCarousel();
renderStories();
renderQuickLinks();
initMotion();
