// Tìm bản tin trong câu trả lời của agent và chỉ giữ các trường cần hiển thị.
// Mẫu chính là chữ thường (đọc được ngay trong chat). Khối ```bantin là mẫu cũ.
const chu = (v, toiDa) => (typeof v === 'string' || typeof v === 'number' ? String(v).slice(0, toiDa) : '');
const sach = (s) => s.replace(/\*\*/g, '').trim();

function docChu(noiDung) {
  const dong = noiDung.normalize('NFC').split('\n').map((d) => d.trim());
  const dau = dong.findIndex((d) => /^#{1,3}\s*Bản tin:/i.test(d));
  if (dau < 0) return null;
  const d = { tieu_de: sach(dong[dau].replace(/^#{1,3}\s*Bản tin:/i, '')), cap_nhat: '', ghi_chu: '', muc: [] };
  let m = null;
  for (const x of dong.slice(dau + 1)) {
    if (!x || x === '---') continue;
    let k;
    if ((k = x.match(/^>\s*(.*)$/))) { d.ghi_chu += (d.ghi_chu ? ' ' : '') + sach(k[1]).replace(/^Ghi chú:\s*/i, ''); m = null; }
    else if ((k = x.match(/^#{2,4}\s+(.*)$/))) { m = { ten: sach(k[1]), so: '', mo_ta: '', nguon: '', link: '', luc: '' }; d.muc.push(m); }
    else if (!m) { if ((k = sach(x).match(/^Cập nhật:\s*(.*)$/i))) d.cap_nhat = k[1]; }
    else if ((k = x.match(/^\**Nguồn:\**\s*(.*)$/i))) {
      const l = k[1].match(/\[([^\]]*)\]\(([^)\s]+)\)/);
      m.nguon = l ? l[1] : sach(k[1].split('·')[0]);
      m.link = l ? l[2] : '';
      m.luc = sach(k[1].split('·').slice(1).join('·'));
    } else if (!m.so && !m.mo_ta && (k = x.match(/^\*\*(.+)\*\*$/))) m.so = k[1];
    else m.mo_ta += (m.mo_ta ? ' ' : '') + sach(x);
  }
  return d.muc.length ? d : null;
}

function gon(d) {
  return {
    trangThai: 'xong',
    banTin: {
      tieuDe: chu(d.tieu_de, 200),
      capNhat: chu(d.cap_nhat, 60),
      ghiChu: chu(d.ghi_chu, 300),
      muc: (Array.isArray(d.muc) ? d.muc : []).slice(0, 6).map((m) => ({
        ten: chu(m?.ten, 160),
        so: chu(m?.so, 80),
        moTa: chu(m?.mo_ta, 400),
        nguon: chu(m?.nguon, 60),
        link: /^https?:\/\//i.test(chu(m?.link, 800)) ? chu(m.link, 800) : '',
        luc: chu(m?.luc, 60),
      })),
    },
  };
}

export function timBanTin(noiDung) {
  const dong = noiDung.split('\n');
  for (let i = dong.length - 1; i >= 0; i--) {
    let buoc;
    try { buoc = JSON.parse(dong[i]); } catch { continue; }
    // Chỉ đọc lời của agent, không đọc nội dung trang web hay câu người dùng gõ.
    if (buoc.source !== 'MODEL' || buoc.type !== 'PLANNER_RESPONSE' || typeof buoc.content !== 'string') continue;
    const d = docChu(buoc.content);
    if (d) return gon(d);
    const khoi = buoc.content.match(/```bantin\s*([\s\S]*?)```/);
    if (!khoi) continue;
    try {
      return gon(JSON.parse(khoi[1]));
    } catch {
      return { trangThai: 'hong' };
    }
  }
  return { trangThai: 'cho' };
}
