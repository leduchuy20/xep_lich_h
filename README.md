# Lịch dạy IC3

Trang xem lịch dạy + nhập thời khoá biểu từ ảnh (OCR chạy ngay trong trình duyệt, ảnh không gửi đi đâu).

- Mở: https://leduchuy20.github.io/xep_lich_h/
- Lịch lấy từ `lich_data.js`; lịch nhập thêm từ ảnh lưu trong trình duyệt đang dùng. Nút **Nạp file lịch…** mở file `lich_data.js` đã lưu; **Ghi ra lich_data.js** để giữ bản sao.
- OCR: Tesseract.js 5.1.1; từng dòng chữ được đọc lại bằng model fine-tune `models/lich3.traineddata.gz` (psm 13).
