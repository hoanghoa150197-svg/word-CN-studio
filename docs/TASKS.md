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

UI01–UI12: tối ưu wrapper và giao diện srcdoc trong index.html, cập nhật cache sw.js; tài liệu kiểm thử tại TRACEABILITY.md. Không sửa index1–index10 hoặc nghiệp vụ Hanzi.
