# Viết Brief và Storyboard video quảng cáo UGC 15-30 giây

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-video-ugc-brief-storyboard` | **Giấy phép:** MIT

Soạn thảo Creative Brief và Storyboard chi tiết từng cảnh (Shot-by-shot) cho video quảng cáo phong cách UGC (User-Generated Content) 15-30 giây dành cho KOC/Creator hoặc đội quay dựng in-house.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Viết Brief và Storyboard video quảng cáo UGC 15-30 giây** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Cần đặt hàng KOC/Creator quay video quảng cáo chuyển đổi cao nhưng trước đây gửi brief chung chung khiến KOC trả về video đẹp nhưng không bán được hàng.
- Đội quay dựng nội bộ cần kịch bản phân cảnh rõ ràng (Visual, Audio/Thoại, Text Overlay, Thời lượng từng giây) để bấm máy nhanh.
- Muốn nhân bản các video UGC tự nhiên (Native Ads) cho TikTok Spark Ads, Reels và YouTube Shorts.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-video-ugc-brief-storyboard` để thực hiện: Viết Brief và Storyboard video quảng cáo UGC 15-30 giây."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Viết Brief và Storyboard video quảng cáo UGC 15-30 giây."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Viết Brief và Storyboard video quảng cáo UGC 15-30 giây."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Cấu trúc Video Direct-Response UGC chuẩn 15-30s: Hook (0-3s) -> Problem/Relate (3-8s) -> Solution & Demo (8-20s) -> Social Proof & CTA (20-30s).
- Quy tắc Safe Zone (vùng an toàn hiển thị) cho video dọc 9:16 trên TikTok, Facebook Reels và YouTube Shorts (tránh bị che text bởi nút Like/Comment/Caption).
- Quy chuẩn pháp lý khi làm việc với KOC/Creator: quyền sử dụng thương mại (Usage Rights), mã Spark Ads và minh bạch quảng cáo theo Luật Quảng cáo sửa đổi.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin sản phẩm & Góc tiếp cận** | Sản phẩm, USP chính cần làm nổi bật và góc Hook đã chọn. |
| **Chân dung KOC / Người lên hình** | Độ tuổi, phong cách, bối cảnh quay (phòng ngủ, văn phòng, ngoài trời, bếp) phù hợp với khách hàng mục tiêu. |
| **Thời lượng & Nền tảng đích** | 15s, 25s hay 30s; chạy trên TikTok, Reels hay YouTube Shorts. |
| **Yêu cầu bắt buộc (Mandatories)** | Cận cảnh kết cấu/tính năng sản phẩm, ưu đãi cần nhắc tới, những điều cấm kỵ không được nói. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin sản phẩm & Góc tiếp cận": "<Sản phẩm, USP chính cần làm nổi bật và góc Hook >",
  "Chân dung KOC / Người lên hình": "<Độ tuổi, phong cách, bối cảnh quay (phòng ngủ, v>",
  "Thời lượng & Nền tảng đích": "<15s, 25s hay 30s; chạy trên TikTok, Reels hay Yo>",
  "Yêu cầu bắt buộc (Mandatories)": "<Cận cảnh kết cấu/tính năng sản phẩm, ưu đãi cần >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định mục tiêu Brief và yêu cầu kỹ thuật quay dựng
  - Ghi rõ mục tiêu video (thu hút chuyển đổi trực tiếp, không phải video review nghệ thuật dài dòng), tỷ lệ khung hình dọc 9:16 (1080x1920), ánh sáng tự nhiên rõ mặt và sản phẩm, âm thanh thu rõ không tạp âm.
  - Quy định vùng an toàn (Safe Zone): không đặt Text Overlay sát mép dưới (25% dưới) và sát lề phải (15% phải) để tránh bị giao diện TikTok/Reels che mất.

### Bước 2: Thiết kế 2-3 phương án Hook 3 giây (0s - 3s)
  - Yêu cầu Creator quay tối thiểu 2-3 đoạn mở đầu 3 giây khác nhau cho cùng 1 thân video để phục vụ A/B Test.
  - Kết hợp cả 3 yếu tố trong 3 giây đầu: Chuyển động tay/hành động bất ngờ + Câu nói đánh trúng vấn đề + Dòng chữ (Text Hook) to rõ ở nửa trên màn hình.

### Bước 3: Viết Storyboard chi tiết theo từng phân cảnh (Shot-by-shot)
  - Cảnh 1 (0-3s): Hook. Cảnh 2 (3-8s): Nêu nỗi đau thực tế bằng ngôn ngữ đời thường. Cảnh 3 (8-18s): Đưa sản phẩm vào giải quyết, quay B-roll cận cảnh quá trình sử dụng/demo hiệu quả.
  - Cảnh 4 (18-25s): Kết quả sau khi dùng hoặc bằng chứng tin cậy. Cảnh 5 (25-30s): CTA rõ ràng chỉ tay vào giỏ hàng hoặc hướng dẫn bấm nút đăng ký kèm ưu đãi.

### Bước 4: Soạn hướng dẫn diễn xuất và quy tắc dựng nhịp nhanh (Pacing)
  - Yêu cầu nhịp cắt cảnh nhanh (mỗi 2-3 giây đổi góc máy hoặc chèn B-roll), cắt bỏ toàn bộ khoảng lặng lấy hơi (Jump-cuts) để giữ Hold Rate.
  - Nhấn mạnh phong cách nói chuyện tự nhiên như đang chia sẻ với bạn bè, tránh đọc thuộc lòng như phát thanh viên.

### Bước 5: Quy định bàn giao file sạch và quyền chạy quảng cáo
  - Yêu cầu Creator giao cả file video hoàn chỉnh (có/không có chữ) và các clip quay thô (Raw Footage) nếu cần đội Media chỉnh sửa lại Hook.
  - Thỏa thuận rõ thời hạn cấp mã Spark Ads / quyền chạy Paid Ads (ví dụ 90 ngày hoặc 365 ngày) trong hợp đồng/booking.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nhịp độ vàng của video UGC chuyển đổi: Thay đổi khung hình/góc quay/B-roll mỗi 2-3 giây (tối thiểu 6-10 cảnh trong 1 video 25-30s).
- Tỷ lệ Safe Zone 9:16: Giữ toàn bộ chữ và điểm nhấn quan trọng trong vùng trung tâm (cách trên 15%, cách dưới 25%, cách phải 15%).
- Quy tắc 1 Body x 3 Hooks: Chỉ tốn thêm 10% công sức quay nhưng tăng gấp 3x cơ hội tìm ra Winning Ad.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Để KOC tự quay mở đầu bằng câu 'Hello mọi người, hôm nay mình lại unbox một món đồ...' mất hết 5 giây đầu khiến người xem lướt qua ngay.
- [!] Chèn chữ phụ đề quá nhỏ hoặc đặt sát đáy màn hình bị thanh mô tả/giỏ hàng TikTok che kín.
- [!] Quên thỏa thuận quyền lấy mã Spark Ads và file raw không chữ trước khi thanh toán cho Creator.

### Checklist đầu ra bắt buộc
- [ ] Tài liệu Creative Brief 1 trang chuẩn gửi KOC/Creator (Mục tiêu, Thông điệp, Safe Zone, Yêu cầu kỹ thuật, Do's & Don'ts).
- [ ] Bảng Storyboard chi tiết từng giây (Thời lượng | Cảnh quay & Hành động | Lời thoại | Text Overlay).
- [ ] 3 kịch bản Hook 3 giây thay thế để quay dự phòng test A/B.
- [ ] Checklist nghiệm thu video đầu ra trước khi đưa vào chạy Ads.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-video-ugc-brief-storyboard.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-video-ugc-brief-storyboard` (Windows) hoặc `~/.gemini/config/plugins/ads-video-ugc-brief-storyboard` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-video-ugc-brief-storyboard/` vào `.agents/skills/ads-video-ugc-brief-storyboard` hoặc `.claude/skills/ads-video-ugc-brief-storyboard`.

### Cấu trúc tệp trong Repository
```text
ads-video-ugc-brief-storyboard/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-video-ugc-brief-storyboard/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
