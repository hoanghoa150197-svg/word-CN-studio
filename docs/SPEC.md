# Hanzi Writing V1.2
Module độc lập, dùng bài học và danh sách đang chọn của ứng dụng gốc. Bốn chế độ: xem nét, theo mẫu, từng nét, trí nhớ. Hanzi Writer kiểm tra nét của chữ đã biết, không nhận dạng chữ tự do. Tra cứu 7 quy tắc, 8 nhóm nét; ví dụ riêng không thay chữ đang học. Thống kê theo bài và vị trí chữ. In giấy luyện tập. Tiến độ lưu qua appStorage hiện có.

V1.1: Không cung cấp chế độ SRS; dữ liệu lịch cũ nếu có được giữ nguyên nhưng không sử dụng.

V1.2: Số lần 1–30 áp dụng cho ba chế độ thực hành; ẩn khi xem nét. Mặc định 5 lần, tự chuyển và khóa chuyển chữ khi chưa hoàn thành lần hiện tại; hoàn thành đủ lần mới chuyển chữ (trừ thao tác bỏ qua có chủ ý hoặc tắt khóa). Bố cục thiết lập, thực hành, tra cứu; cài đặt phụ và thống kê thu gọn. Đổi chế độ hoặc số lần sẽ bắt đầu lại lượt viết của chữ hiện tại.

## UI Optimization v1.0
Giữ 4 chế độ học, nhận diện xanh teal, logic và hợp đồng dữ liệu. Bảng bài học/thiết lập có nút ẩn hiện, mặc định ẩn ở viewport <=760px; không lưu preference vào dữ liệu đồng bộ. Các nhóm quản lý bài, phát âm, reset, nhập dữ liệu và danh sách từ dùng details/summary; danh sách và thiết lập cơ bản mở mặc định khi sidebar mở. Nút dừng âm thanh và trạng thái phát âm luôn nằm ngoài sidebar. Nội dung luyện tập mở rộng khi đóng sidebar. Bảng dịch cuộn cục bộ, chiều cao tự nhiên khi ít từ. Các màn hình dùng typography, spacing và focus thống nhất.
