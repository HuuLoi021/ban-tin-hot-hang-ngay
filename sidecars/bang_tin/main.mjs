// Phục vụ trang nút bấm và đọc kết quả agent trả về.
// Việc tạo chat mới dùng API có sẵn của sidecar_sdk. Chương trình này chỉ đọc, không ghi tệp.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SidecarApp } from 'sidecar_sdk';
import { timBanTin } from './doc_ket_qua.mjs';

const here = dirname(fileURLToPath(import.meta.url));

// Thư mục chứa các cuộc chat. ANTIGRAVITY_EXECUTABLE_DATA_DIR là thư mục riêng của bảng
// (<gốc>/sidecar_data/<plugin>/<bảng>/data), nên phải đi ngược lên <gốc>.
function thuMucGoc() {
  if (process.env.ANTIGRAVITY_SIDECAR_APP_DATA_DIR) return process.env.ANTIGRAVITY_SIDECAR_APP_DATA_DIR;
  for (let d = process.env.ANTIGRAVITY_EXECUTABLE_DATA_DIR || ''; d && d !== dirname(d); d = dirname(d)) {
    if (basename(d) === 'sidecar_data') return dirname(d);
  }
  return join(homedir(), '.gemini', 'antigravity');
}
const duLieu = thuMucGoc();

function docKetQua(id) {
  // Chỉ nhận mã chat, không nhận đường dẫn.
  if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) return { trangThai: 'sai' };
  // Không thấy nơi chứa chat thì báo ngay, đừng để người dùng chờ.
  if (!existsSync(join(duLieu, 'brain'))) return { trangThai: 'sai' };
  const thuMuc = join(duLieu, 'brain', id, '.system_generated', 'logs');
  const tep = ['transcript_full.jsonl', 'transcript.jsonl'].map((t) => join(thuMuc, t)).find(existsSync);
  if (!tep) return { trangThai: 'cho' };
  return timBanTin(readFileSync(tep, 'utf-8'));
}

const app = new SidecarApp();
app.page('/', () => readFileSync(join(here, 'index.html'), 'utf-8'));
app.api('/api/ketqua', (data) => docKetQua(String(data.id || '')));
app.run();
