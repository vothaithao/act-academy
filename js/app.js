{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = Object.fromEntries(CLASSES.map(c => [c.id, c]));
const ids = f => CLASSES.filter(f).map(c => c.id);

const PAGES = {
  'dien-vien': { nav: 'Diễn viên', kick: 'Từ 18 tuổi · Lộ trình chính', title: 'Lộ trình diễn viên chuyên nghiệp', img: 'img/rehearsal.jpg',
    lead: 'Bốn cấp kỹ thuật và một cấp thực chiến theo phương pháp A.C.T. Mỗi cấp một kỹ năng, một clip cho showreel và hồ sơ trên dienvienvn.com.',
    facts: [['Đối tượng', 'Từ 18 tuổi'], ['Kinh nghiệm', 'Không cần'], ['Lộ trình', 'ACT 0 → ACT 4 → Onset'], ['Mỗi cấp', '9 buổi'], ['Đầu ra', 'Showreel, dienvienvn.com']],
    groups: [['', ['act-0','act-1','act-2','act-3','act-4','act-onset']]] },
  'chuong-trinh': { nav: 'Chương trình', kick: 'Gói năm · Câu lạc bộ · Giảng viên', title: 'Chương trình', img: 'img/premiere.jpg',
    lead: 'ACT Industry Program trọn gói 1 năm, Scene Study Club tập cảnh phim thật cùng người làm phim, và ACT Fellowship đào tạo giảng viên kế cận.',
    facts: [['Industry Program', 'Trọn gói 1 năm'], ['Scene Study Club', '5 tuần'], ['ACT Fellowship', 'Theo lộ trình']],
    groups: [['', ['industry','ssc','fellowship']]] },
  'ky-nang': { nav: 'Lớp kỹ năng', kick: 'Người lớn · Học riêng được', title: 'Lớp kỹ năng nghề ngắn hạn', img: 'img/selftape.jpg',
    lead: 'Lớp ngắn 1–4 buổi, mỗi lớp bổ sung trực tiếp một kỹ năng diễn viên cần khi đi casting hoặc ra set. Mở cho cả người ngoài và học viên A.C.T.',
    facts: [['Số lớp', '13 lớp + 3 workshop'], ['Thời lượng', '1–4 buổi mỗi lớp'], ['Học viên cũ', 'Giảm 40%']],
    groups: [['Workshop 1 buổi', ['ws-casting','ws-headshot','ws-selftape']], ...Object.entries(CATS).map(([k, v]) => [k + ' · ' + v, ids(c => c.cat === k)])] },
  'ekip': { nav: 'Ê-kíp sản xuất', kick: 'Đào tạo ê-kíp sản xuất', title: 'Đào tạo ê-kíp sản xuất', img: 'img/director.jpg',
    lead: 'Đạo diễn, casting, vận hành phim trường và kỹ thuật hình ảnh, âm thanh. Học viên ê-kíp thực hành trên chính dự án phim ACT Onset cùng học viên diễn viên.',
    facts: [['Số lớp', '10 lớp, 3 nhóm'], ['Thực chiến', 'Dự án ACT Onset'], ['Thời lượng', '4–6 buổi mỗi lớp']],
    groups: Object.entries(CREWCATS).map(([k, v]) => [v, ids(c => c.crewCat === k)]) },
  'tre-em': { nav: 'Trẻ em', kick: '12–17 tuổi · Cùng đối tác JMC, AIM', title: 'ACT School Pathway', img: 'img/kids-class.jpg',
    lead: 'Học sinh THCS, THPT học song song chương trình phổ thông, tự tin trước ống kính trong một môi trường an toàn. Đến 18 tuổi có thể nhận vai teen qua dienvienvn.com hoặc học tiếp ACT Industry Program.',
    facts: [['Đối tượng', '12–17 tuổi'], ['Lịch học', 'Cuối tuần, theo học kỳ'], ['Đầu ra', 'Phim ngắn học đường']],
    groups: [['', ['school']]] }
};
const pageOf = id => Object.keys(PAGES).find(p => PAGES[p].groups.some(g => g[1].includes(id)));

$('#mainNav').innerHTML = `<a href="#">Trang chủ</a>` + Object.entries(PAGES).map(([k, p]) => `<a href="#${k}" data-p="${k}">${p.nav}</a>`).join('');
$('#ftNav').innerHTML = Object.entries(PAGES).map(([k, p]) => `<a href="#${k}">${p.title}</a>`).join('');

const home = () => {
  const card = (k, kick, h, d, img) => `<a href="#${k}"><img class="bg" src="${img}" alt=""><div class="in"><p style="font-size:14px;color:#CFCFCA">${kick}</p><h2>${h}</h2><p style="max-width:28em;color:#E2E2DD">${d}</p><span class="arrow">Xem chi tiết →</span></div></a>`;
  return `<section class="hero"><img class="bg" src="img/hero.jpg" alt=""><div class="wrap">
  <p style="font-size:15px;color:#CFCFCA">A.C.T Academy · Danh mục lớp học 2027</p>
  <h1>Be ready.<br><em>Be seen.</em></h1>
  <p class="lead" style="color:#E2E2DD">Lớp học cho người lớn và trẻ em, đào tạo diễn viên và đào tạo ê-kíp sản xuất.</p></div></section>
  <section class="split">
  ${card('dien-vien', 'Từ 18 tuổi · ACT 0 → ACT Onset', 'Đào tạo diễn viên', 'Lộ trình diễn viên chuyên nghiệp, ACT Industry Program trọn gói 1 năm và Scene Study Club.', 'img/rehearsal.jpg')}
  ${card('ky-nang', 'Người lớn · 1–4 buổi mỗi lớp', 'Lớp học người lớn', 'Lớp kỹ năng nghề ngắn hạn và workshop: casting, self-tape, trường quay, hành động, sự nghiệp.', 'img/selftape.jpg')}
  ${card('tre-em', '12–17 tuổi', 'Lớp học trẻ em', 'ACT School Pathway: tự tin, biểu đạt, phim ngắn học đường, học song song chương trình phổ thông.', 'img/kids-class.jpg')}
  ${card('ekip', 'Đạo diễn · Casting · Sản xuất', 'Đào tạo ê-kíp sản xuất', 'Đạo diễn làm việc với diễn viên, casting director, trợ lý đạo diễn, quay phim, âm thanh và hơn nữa.', 'img/director.jpg')}
  </section>
  <section class="band dark"><div class="wrap" style="display:grid;gap:40px">
  <div class="sec-h" style="margin:0"><p class="kick">Phương pháp A.C.T</p><h2>Suy nghĩ có chủ ý</h2><p class="lead">Ống kính bắt được suy nghĩ. Phương pháp A.C.T dạy diễn viên tạo suy nghĩ thật phía sau mỗi câu thoại, để cảm xúc và phản ứng đến tự nhiên và lặp lại được qua nhiều take.</p></div>
  <div class="cycle"><div><b>Khởi đầu</b><span class="mute">Điều xảy ra trong cảnh.</span></div><div><b>Lắng nghe</b><span class="mute">Nhận thật điều bạn diễn nói và làm.</span></div><div><b>Cảm xúc</b><span class="mute">Sinh ra từ suy nghĩ, không phải gồng.</span></div><div><b>Hiện / Ẩn</b><span class="mute">Để lộ ra hay giữ lại, như người thật.</span></div><div><b>Phản ứng</b><span class="mute">Giọng nói, cử chỉ, thoại và hành động.</span></div></div>
  </div></section>`;
};

const detail = c => {
  const skill = c.group === 'skill';
  const ses = c.sessions.map((s, i) => `<details${i === 0 ? ' open' : ''}><summary><span class="t">${esc(s.t)}</span><h4>${esc(s.title)}</h4><i aria-hidden="true">+</i></summary><div class="body">${
    s.parts ? s.parts.map(p => `<div><p class="pk">${esc(p.k)}</p><ul class="dl">${p.v.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')
            : `<ul class="dl">${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`}</div></details>`).join('');
  return `<div class="lv"><div style="display:grid;gap:22px;align-content:start">
   <div style="display:grid;gap:10px"><p class="kick" style="margin:0">${esc(c.group === 'path' ? c.code : c.en)}${c.status === 'new' ? ' · Mới 2027' : ''}</p><h3 style="font-size:clamp(28px,3vw,40px)">${esc(c.name)}</h3><p class="lead">${esc(c.outcome)}</p></div>
   ${c.learn ? `<div><h4 style="margin-bottom:12px">Học xong bạn sẽ</h4><ul class="chk">${c.learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
   <div><h4 style="margin-bottom:6px">Giáo trình</h4><div class="lesson">${ses}</div></div>
  </div>
  <aside class="side">
   <div><h4>${skill ? 'Nên học khi' : 'Dành cho'}</h4><p>${esc(c.who)}</p></div>
   ${skill ? '' : `<div><h4>Điều kiện</h4><p>${esc(c.pre)}</p></div>`}
   <div><h4>Thời lượng</h4><p>${esc(c.dur)}</p></div>
   <div><h4>Mang về</h4><ul class="chk">${c.take.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Tiêu chí đạt</h4><p>${esc(c.pass)}</p></div>
   ${c.add2027 ? `<div><h4>Bổ sung năm 2027</h4><ul class="chk">${c.add2027.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
   ${c.note ? `<div><h4>Ghi chú</h4><p>${esc(c.note)}</p></div>` : ''}
  </aside></div>`;
};

const page = (k, sel) => {
  const p = PAGES[k], all = p.groups.flatMap(g => g[1]);
  sel = all.includes(sel) ? sel : all[0];
  const bar = p.groups.map(([t, list]) => `${t ? `<p class="kick" style="margin:22px 0 8px">${esc(t)}</p>` : ''}<div class="lv-bar" role="tablist" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,${all.length > 6 ? 230 : 160}px),1fr))">${list.map(id => { const c = byId[id]; return `<button role="tab" data-sel="${id}" aria-selected="${id === sel}"><b>${esc(c.group === 'path' ? c.code : c.name)}</b><small>${esc(c.group === 'path' ? c.name : c.dur)}</small></button>`; }).join('')}</div>`).join('');
  return `<section class="phero dark"><img class="bg" src="${p.img}" alt=""><div class="wrap" style="display:grid;gap:18px">
   <p class="crumb"><a href="#">Trang chủ</a> / ${esc(p.title)}</p>
   <p style="font-size:14px;color:#CFCFCA">${esc(p.kick)}</p>
   <h1 style="font-size:clamp(40px,6vw,80px)">${esc(p.title)}</h1>
   <p class="lead" style="color:#E2E2DD">${esc(p.lead)}</p>
   <div class="facts">${p.facts.map(([a, b]) => `<div><small>${esc(a)}</small><strong>${esc(b)}</strong></div>`).join('')}</div>
  </div></section>
  <section class="band"><div class="wrap">
   ${all.length > 1 ? `<div class="sec-h" style="margin-bottom:8px"><p class="kick">Chương trình học</p><h2>Chọn ${k === 'dien-vien' ? 'cấp' : 'lớp'} để xem giáo trình</h2></div>${bar}` : ''}
   <div id="det">${detail(byId[sel])}</div>
  </div></section>`;
};

const route = () => {
  const h = location.hash.slice(1);
  const k = PAGES[h] ? h : pageOf(h);
  $('#view').innerHTML = k ? page(k, h) : home();
  document.querySelectorAll('#mainNav a').forEach(a => a.toggleAttribute('aria-current', (a.dataset.p || '') === (k || '') && (a.dataset.p ? true : !k)));
  document.querySelectorAll('#mainNav a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
  $('#hdr').classList.remove('open');
  if (!byId[h] || PAGES[h]) scrollTo(0, 0);
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sel]'); if (!b) return;
  const id = b.dataset.sel;
  document.querySelectorAll('[data-sel]').forEach(x => x.setAttribute('aria-selected', x === b));
  $('#det').innerHTML = detail(byId[id]);
  history.replaceState(null, '', '#' + id);
  $('#det').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});
$('#burger').addEventListener('click', () => { const o = $('#hdr').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
addEventListener('hashchange', route);
route();
}
