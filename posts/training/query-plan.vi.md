<!-- date: 2026-12-12 -->

# Buổi 04 — Đọc query plan cùng team

Buổi này bắt đầu bằng một truy vấn chậm trên bảng notes. Mỗi người đoán xem database phải đọc bao nhiêu dòng để lấy mười bài mới nhất.

Cả nhóm so sánh dự đoán với số dòng thực tế rồi thử thêm index trên bản dữ liệu mẫu.

## Bài tập tại chỗ

~~~sql
EXPLAIN ANALYZE
SELECT * FROM notes
ORDER BY created_at DESC LIMIT 10;
~~~

Chạy lại sau khi thêm index cho created_at. Bước sort còn xuất hiện trong plan không?
