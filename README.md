# Bản tin hot hằng ngày

Bảng nút bấm cho Antigravity trên máy Windows. Bấm một nút, AI đi đọc tin cho bạn.

## Cách cài: dán một câu vào Antigravity

```
Cài giúp tôi bảng tin từ https://github.com/HuuLoi021/ban-tin-hot-hang-ngay vào Antigravity. Đọc README rồi làm theo.
```

1. Dán câu trên vào khung chat của Antigravity.
2. AI xin quyền chạy lệnh. Bạn đọc rồi bấm đồng ý.
3. Cài xong, tắt hẳn Antigravity rồi mở lại.
4. Gõ "mở bảng tin", rồi bấm link hiện ra.

## Bạn nên biết

- Bảng chạy một chương trình nhỏ bên trong Antigravity.
- Chương trình này đọc câu trả lời trong đoạn chat để hiện lên bảng.
- Số liệu do AI tìm. Bạn mở nguồn kiểm lại trước khi dùng.
- Đây không phải lời khuyên đầu tư.
- Mình mới thử trên một máy.

Muốn gỡ: xóa thư mục `%USERPROFILE%\.gemini\config\plugins\ban-tin-hot-hang-ngay`, rồi mở lại Antigravity.

## Quà thêm: học thử Level 1 miễn phí

Thử thách Nhân Sự AI giúp anh/chị tập giao việc cho AI.  
Anh/chị nhập Gmail, rồi điền FREELEVEL1 vào ô Mã giới thiệu.  
Mỗi ngày mở một bài. Không cần chuyển tiền.  
Anh/chị bắt đầu với Codex hoặc Antigravity bản miễn phí.  
Bản miễn phí có giới hạn lượt dùng.  
Cần dùng nhiều hơn: ChatGPT Plus đang tặng tháng đầu, tùy tài khoản.  
Sau đó gói tự gia hạn và tính phí. Không muốn trả thì hủy trước.  

https://editvideoagent.com/thuthach/nhan-su-AI

---

## Dành cho AI agent

Người dùng không rành kỹ thuật. Nói tiếng Việt, câu ngắn.

1. Chỉ làm trên Windows. Máy khác thì báo là chưa hỗ trợ.
2. Nói trước cho người dùng: sẽ tải kho này và chép vào thư mục plugin của Antigravity.
3. Chạy đúng đoạn PowerShell dưới đây, không thêm lệnh khác.

```powershell
$ErrorActionPreference = "Stop"
$cfg = "$env:USERPROFILE\.gemini\config"
if (-not (Test-Path $cfg)) { throw "Chưa thấy Antigravity trên máy này." }
$tam = Join-Path $env:TEMP ("bantin-" + [guid]::NewGuid())
New-Item -ItemType Directory $tam | Out-Null
Invoke-WebRequest "https://github.com/HuuLoi021/ban-tin-hot-hang-ngay/archive/refs/heads/main.zip" -OutFile "$tam\kho.zip" -UseBasicParsing
Expand-Archive "$tam\kho.zip" $tam
$dich = "$cfg\plugins\ban-tin-hot-hang-ngay"
New-Item -ItemType Directory -Force $dich | Out-Null
Copy-Item "$tam\ban-tin-hot-hang-ngay-main\*" $dich -Recurse -Force
Write-Output "Da cai vao $dich"
```

4. Xong thì bảo người dùng tắt hẳn Antigravity rồi mở lại, sau đó gõ "mở bảng tin".
