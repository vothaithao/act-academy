// Kiểm tra dữ liệu và trang trước khi đẩy lên. Chạy: npm run check
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const errors = [];
const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync('js/data.js', 'utf8') + '\n;this.CLASSES=CLASSES;this.CATS=CATS;this.CREWCATS=CREWCATS;', ctx);
const { CLASSES, CATS, CREWCATS } = ctx;
const app = readFileSync('js/app.js', 'utf8');

const seen = new Set();
const need = ['id', 'name', 'group', 'who', 'dur', 'take', 'pass', 'sessions'];
for (const c of CLASSES) {
  const where = c.id || c.name || '(không tên)';
  for (const k of need) if (c[k] == null || c[k] === '') errors.push(`${where}: thiếu trường "${k}"`);
  if (seen.has(c.id)) errors.push(`${where}: id bị trùng`);
  seen.add(c.id);
  if (!/^[a-z0-9-]+$/.test(c.id || '')) errors.push(`${where}: id chỉ dùng a-z, 0-9 và dấu -`);
  if (!Array.isArray(c.sessions) || !c.sessions.length) errors.push(`${where}: chưa có giáo trình (sessions)`);
  for (const s of c.sessions || []) if (!s.items && !s.parts) errors.push(`${where} / ${s.t}: buổi học thiếu items hoặc parts`);
  if (c.group === 'skill' && !CATS[c.cat]) errors.push(`${where}: nhóm kỹ năng "${c.cat}" không có trong CATS`);
  if (c.group === 'crew' && !CREWCATS[c.crewCat]) errors.push(`${where}: nhóm ê-kíp "${c.crewCat}" không có trong CREWCATS`);
  if (!['skill', 'crew'].includes(c.group) && !app.includes(`'${c.id}'`)) errors.push(`${where}: chưa được thêm vào PAGES trong js/app.js nên không hiện trên trang`);
}
for (const m of app.matchAll(/'(img\/[\w.-]+)'/g)) if (!existsSync(m[1])) errors.push(`js/app.js dùng ảnh ${m[1]} nhưng file không tồn tại`);
const banned = ['Khung đề xuất', 'chưa có giáo trình chính thức', 'cần giảng viên duyệt'];
for (const f of ['index.html', 'js/data.js', 'js/app.js']) {
  const t = readFileSync(f, 'utf8');
  for (const b of banned) if (t.includes(b)) errors.push(`${f}: còn cụm từ không dùng "${b}"`);
}
if (readFileSync('CNAME', 'utf8').trim() !== 'act.thaithao.com') errors.push('CNAME phải là act.thaithao.com');

if (errors.length) { console.error('✗ Có lỗi:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`✓ Ổn: ${CLASSES.length} lớp học, dữ liệu hợp lệ.`);
