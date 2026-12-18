# Traceability / Tasks / Test
T01–T02: phân tích wrapper, bài học và adapter; SPEC/ARCHITECTURE.
T03–T06: writing.js: loader, chế độ, bảng tra cứu.
T07–T10: adapter + appStorage, thống kê; không đổi cơ chế CAS.
T11: sw.js cache shell và CDN; offline có điều kiện, đăng nhập vẫn theo ứng dụng gốc.
T12: print stylesheet và nút in.
T13: node --check script gốc/adapter/module/service worker: PASS; kiểm tra ID trùng: PASS. Chưa chạy UI, kiểm tra nét thực, thiết bị cảm ứng, Supabase, offline thực tế hoặc hồi quy trình duyệt. Không truy cập được CDN từ môi trường build.
T14: ZIP và tài liệu.

V1.1: Loại bỏ giao diện, bộ lọc và logic SRS; kiểm tra cú pháp writing.js và sw.js, không kiểm thử trình duyệt.

V1.2: cập nhật UI, số lần, điều hướng, cache. Node syntax và kiểm thử logic với Hanzi Writer/DOM giả lập: PASS. Chưa kiểm thử giao diện thực, CDN, chuột/cảm ứng hoặc Supabase.

## UI Optimization v1.0 — báo cáo
Baseline: index.html là wrapper Supabase, giải mã RAW thành iframe srcdoc; index1–index10 được giữ nguyên (bản lịch sử theo cấu trúc và entry point). Không có git working tree trong ZIP. Baseline đọc tĩnh; chưa chụp ảnh trước sửa.

| Chức năng | Ưu tiên | Vị trí mới / đường truy cập | Test |
|---|---|---|---|
| Luyện chép Hán/Pinyin, nghe, ẩn từ, kiểm tra, trước/sau, ngẫu nhiên, đã thuộc | P1 | Tab Luyện chép, các nút cũ | A,B |
| Flashcard, chiều học, bộ thẻ, lật/chấm, xáo trộn/reset | P1/P2 | Tab Flashcard, bộ lọc hai cột | A,B |
| Luyện dịch, chiều, kiểm tra, hiện đáp án, nghe, học lại | P1/P2 | Tab Luyện dịch, bảng cuộn riêng | A,B |
| Luyện viết Hán, 4 chế độ, nét, tra cứu, in, thống kê | P1/P3 | Tab Luyện viết chữ Hán, giữ module | A,B |
| Chọn bài, chủ đề, số lần, thứ tự, chế độ | P2 | Bài học & thiết lập | A,B |
| CRUD bài và từ, tìm kiếm, CSV/XLSX export | P3 | Bài học & thiết lập → Quản lý bài học → Quản lý từ vựng | A |
| Chọn từ, cập nhật danh sách | P2 | Luyện chép → Chọn từ và xem danh sách | A |
| Cài đặt TTS / dừng / trạng thái | P3/P2 | Sidebar → phát âm; dừng và trạng thái ở thanh ngoài | A |
| Tiến độ, reset, nhập CSV/Sheets | P2/P4 | Sidebar, reset và nhập dạng accordion | A |
| Auth, sao lưu JSON, sync CAS, migration, conflict | P2/P4 | Wrapper Tài khoản & Sao lưu, giữ nguyên | A |

UI01/04/05: typography, spacing; UI02/06/07: tăng trọng tâm luyện tập, nút phụ nhẹ hơn, bỏ chiều cao dư; UI03/08/09: details và sidebar focus; UI10: grid mobile và overflow cục bộ; UI11: màu teal, focus, button, dialog; UI12: bảo toàn script và ID. Files: index.html, sw.js, bốn tài liệu SDD. Không đổi module writing.js/CSS hoặc file lịch sử.

- A PASS (kiểm tra tĩnh): tất cả script iframe gốc giữ nguyên nội dung và thứ tự, tất cả ID cũ còn tồn tại; node --check wrapper, script iframe, module Hanzi, SW. Không phải kiểm thử nghiệp vụ.
- B PASS (Chromium headless, iframe thử nghiệm, appStorage giả lập, module Hanzi nhúng trực tiếp chỉ trong harness): 320/375/768/1024/1440px, đóng sidebar giữ giá trị input, chuyển 4 tab, Hanzi panel tồn tại, document không tràn ngang khi sidebar đóng, không có pageerror ghi nhận. Không chạy auth thật.
- NOT RUN: so sánh ảnh baseline, kiểm tra zoom 200%, contrast đo tự động, bàn phím đầy đủ, dữ liệu dài/rỗng, CRUD thực tế, nhập/xuất, TTS, nét Hán thực tế, Supabase, PWA offline/update thực tế, thiết bị thật. Điều hướng HTTP sandbox bị chặn; dùng harness srcdoc với storage giả lập thay thế. Không tuyên bố nghiệm thu đầy đủ.
- Triển khai: sao lưu JSON, thay toàn bộ thư mục trên cùng repository/origin, mở lại khi online; SW đổi version, không thay đổi khóa dữ liệu. Rollback bằng ZIP gốc, không xóa dữ liệu trang.
