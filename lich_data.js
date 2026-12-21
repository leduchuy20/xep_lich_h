/* =====================================================================
   DỮ LIỆU LỊCH DẠY — được trang lich_day.html đọc vào.
   Mỗi tuần mới: thêm 1 khối vào mảng LICH.weeks (Claude có thể làm từ ảnh).

   Mỗi tiết dạy là 1 dòng:
     d    : ngày (YYYY-MM-DD)
     s    : mã trường (khai báo trong LICH.schools)
     tiet : các tiết, vd [6] hoặc [1,2]
     t    : [giờ bắt đầu, giờ kết thúc]
     mon  : môn dạy
     pm   : phòng máy
     lop  : lớp
     gv   : giáo viên ("" nếu chưa phân công)
     tg   : danh sách trợ giảng
     dc   : true nếu là "lịch có điều chỉnh" (chữ đỏ trong bảng gốc)
   Ghi chú theo ngày (notes): cancel:true nghĩa là các tiết của trường đó
   trong ngày đó bị nghỉ (vd. thi HKI).
   ===================================================================== */

window.LICH = {
  me: "Lê Đức Huy",

  schools: {
    PP:  { name: "THCS Phong Phú", full: "THCS Phong Phú - Bình Hưng",
           addr: "Số 29, Đường số 14, KDC số 4, Xã Phong Phú, Huyện Bình Chánh, TP.HCM",
           color: "#2563eb" },
    HB:  { name: "TH Hòa Bình", full: "TH Hòa Bình PH - Hòa Bình",
           addr: "79/22 Âu Cơ, Phường Hòa Bình, Thành phố Hồ Chí Minh",
           color: "#d97706" },
    VVT: { name: "TH Võ Văn Tần", full: "TH Võ Văn Tần PH - Bình Tây",
           addr: "100 Phan Văn Khoẻ, Phường 2, Quận 6, TP. HCM",
           color: "#059669" }
  },

  weeks: [
    {
      start: "2026-12-21",   // Thứ 2
      end:   "2026-12-27",
      notes: [
        { s: "PP", d: "2026-12-21", text: "Thi HKI – HS nghỉ", cancel: true },
        { s: "PP", d: "2026-12-22", text: "Thi HKI – HS nghỉ", cancel: true },
        { s: "PP", d: "2026-12-23", text: "Thi HKI – HS nghỉ", cancel: true },
        { s: "PP", d: "2026-12-24", text: "Học bù ngày 24/11" },
        { s: "PP", d: "2026-12-25", text: "Học bù ngày 01/01" }
      ],
      sessions: [
        /* ---------------- THCS Phong Phú ---------------- */
        // Thứ 2 – 21/12 (thi HKI, HS nghỉ)
        { d:"2026-12-21", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A1",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A9",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A7",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A3",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A7",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A1",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A8",  gv:"", tg:[] },
        { d:"2026-12-21", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV3", pm:"PM4", lop:"8A1",  gv:"", tg:[] },
        // Thứ 3 – 22/12 (thi HKI, HS nghỉ)
        { d:"2026-12-22", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A3",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A13", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A9",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A7",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A10", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM2", lop:"8A10", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A2",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A6",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[6,7], t:["13:15","14:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A13", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A5",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A9",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A2",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM4", lop:"8A11", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A10", gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A5",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A9",  gv:"", tg:[] },
        { d:"2026-12-22", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A7",  gv:"", tg:[] },
        // Thứ 4 – 23/12 (thi HKI, HS nghỉ)
        { d:"2026-12-23", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A11", gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A13", gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[8,9], t:["15:15","16:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A5", gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A6",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A8",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A2",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV3", pm:"PM2", lop:"8A2",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A1",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A11", gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A9",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A5",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A4",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A6",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A2",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV3", pm:"PM4", lop:"8A11", gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A6",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A7",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A4",  gv:"", tg:[] },
        { d:"2026-12-23", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A3",  gv:"", tg:[] },
        // Thứ 5 – 24/12 (học bù ngày 24/11)
        { d:"2026-12-24", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A3",  gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A11", gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A9",  gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A7",  gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A12", gv:"Hoàng Minh Huy", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM2", lop:"8A10", gv:"Hoàng Minh Huy", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A2",  gv:"Hoàng Minh Huy", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A6",  gv:"Hoàng Minh Huy", tg:["Lê Đức Huy"] },
        { d:"2026-12-24", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A9",  gv:"Hứa Lê Anh Tuấn", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[7,8], t:["14:05","16:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A5", gv:"Hứa Lê Anh Tuấn", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV3", pm:"PM4", lop:"8A1",  gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-24", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM4", lop:"8A11", gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-24", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A10", gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-24", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A7",  gv:"Lê Đức Huy", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A9",  gv:"Lê Đức Huy", tg:[] },
        { d:"2026-12-24", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A6",  gv:"Lê Đức Huy", tg:[] },
        // Thứ 6 – 25/12 (học bù ngày 01/01)
        { d:"2026-12-25", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A11", gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A1",  gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM1", lop:"6A3",  gv:"Trần Văn Trường", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A8",  gv:"Phạm Minh Trị", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A4",  gv:"Phạm Minh Trị", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV1", pm:"PM2", lop:"6A12", gv:"Phạm Minh Trị", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[9], t:["16:05","16:50"], mon:"IC3 GS6 LV3", pm:"PM2", lop:"8A2",  gv:"Phạm Minh Trị", tg:["Hứa Lê Anh Tuấn","Trần Văn Trường"] },
        { d:"2026-12-25", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A3",  gv:"Hứa Lê Anh Tuấn", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A7",  gv:"Hứa Lê Anh Tuấn", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM3", lop:"7A11", gv:"Hứa Lê Anh Tuấn", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A8",  gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-25", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A10", gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-25", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV2", pm:"PM4", lop:"7A6",  gv:"Lê Trung Thịnh", tg:[], dc:true },
        { d:"2026-12-25", s:"PP", tiet:[6], t:["13:15","14:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A5",  gv:"Lê Đức Huy", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[7], t:["14:05","14:50"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A4",  gv:"Lê Đức Huy", tg:[] },
        { d:"2026-12-25", s:"PP", tiet:[8], t:["15:15","16:00"], mon:"IC3 GS6 LV3", pm:"PM5", lop:"8A8",  gv:"Lê Đức Huy", tg:[] },

        /* ---------------- TH Hòa Bình ---------------- */
        { d:"2026-12-23", s:"HB", tiet:[1,2], t:["07:40","08:55"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3.7", gv:"Nguyễn Hoàng Kỳ Châu", tg:["Trần Thanh Bình"] },
        { d:"2026-12-24", s:"HB", tiet:[1,2], t:["07:40","08:55"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3.6", gv:"Nguyễn Hoàng Kỳ Châu", tg:["Lê Đức Huy","Trần Thanh Bình"] },
        { d:"2026-12-24", s:"HB", tiet:[3,4], t:["09:30","10:45"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3.5", gv:"Nguyễn Hoàng Kỳ Châu", tg:["Lê Đức Huy","Trần Thanh Bình"] },

        /* ---------------- TH Võ Văn Tần ---------------- */
        { d:"2026-12-21", s:"VVT", tiet:[6,7], t:["13:30","14:45"], mon:"IC3 SPARK GS6 LV2", pm:"PM1", lop:"4/6", gv:"Phạm Mạnh Tuấn", tg:[] },
        { d:"2026-12-22", s:"VVT", tiet:[6,7], t:["13:30","14:45"], mon:"IC3 SPARK GS6 LV3", pm:"PM1", lop:"5/5", gv:"Phạm Mạnh Tuấn", tg:[] },
        { d:"2026-12-23", s:"VVT", tiet:[1,2], t:["07:30","08:45"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3/7", gv:"Phạm Mạnh Tuấn", tg:["Huỳnh Tấn Luật","Nguyễn Hoàng Nghĩa"] },
        { d:"2026-12-23", s:"VVT", tiet:[3,4], t:["09:20","10:35"], mon:"IC3 SPARK GS6 LV2", pm:"PM1", lop:"4/7", gv:"Phạm Mạnh Tuấn", tg:["Huỳnh Tấn Luật","Nguyễn Hoàng Nghĩa"] },
        { d:"2026-12-24", s:"VVT", tiet:[6,7], t:["13:30","14:45"], mon:"IC3 SPARK GS6 LV3", pm:"PM1", lop:"5/7", gv:"Phạm Mạnh Tuấn", tg:[] },
        { d:"2026-12-24", s:"VVT", tiet:[8,9], t:["15:05","16:20"], mon:"IC3 SPARK GS6 LV3", pm:"PM1", lop:"5/6", gv:"Phạm Mạnh Tuấn", tg:[] },
        { d:"2026-12-25", s:"VVT", tiet:[1,2], t:["07:30","08:45"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3/8", gv:"Phạm Mạnh Tuấn", tg:["Lê Đức Huy","Nguyễn Hoàng Nghĩa"] },
        { d:"2026-12-25", s:"VVT", tiet:[3,4], t:["09:20","10:35"], mon:"IC3 SPARK GS6 LV1", pm:"PM1", lop:"3/6", gv:"Phạm Mạnh Tuấn", tg:["Lê Đức Huy","Nguyễn Hoàng Nghĩa"] },
        { d:"2026-12-25", s:"VVT", tiet:[6,7], t:["13:30","14:45"], mon:"IC3 SPARK GS6 LV2", pm:"PM1", lop:"4/8", gv:"Phạm Mạnh Tuấn", tg:[] }
      ]
    }
  ]
};
