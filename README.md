# Lịch dạy IC3

Trang xem lịch dạy + nhập thời khoá biểu từ ảnh (OCR chạy ngay trong trình duyệt, ảnh không gửi đi đâu).

- Mở: https://leduchuy20.github.io/xep_lich_h/
- Lịch đồng bộ qua Supabase (nút ☁ — đăng nhập để xem/lưu, chỉ chủ tài khoản đọc được); bản trong trình duyệt dùng được khi mất mạng. **Ghi ra lich_data.js** để giữ bản sao, **Nạp file lịch…** để nạp lại.
- OCR: Tesseract.js 5.1.1; từng dòng chữ được đọc lại bằng model fine-tune `models/lich3.traineddata.gz` (psm 13).
