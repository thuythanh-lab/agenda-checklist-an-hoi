// Wedding Command Center — Minh & Thuỷ. Paste into a NEW Google Sheet's Apps Script.
const CATALOG = [
 [
  "0-1",
  "Điều phối chung",
  "Tạo nhóm liên lạc và gửi danh bạ tất cả nhà cung cấp"
 ],
 [
  "0-2",
  "Điều phối chung",
  "Chốt người giữ đồ cá nhân và hỗ trợ váy cô dâu"
 ],
 [
  "0-3",
  "Điều phối chung",
  "Chỉ định người kiểm tra đồ và bàn giao cuối tiệc"
 ],
 [
  "0-4",
  "Nhà gái",
  "Chốt đại diện phát biểu và chuẩn bị lời đáp của mẹ Thuỷ"
 ],
 [
  "0-5",
  "Nhà gái",
  "Sắp xếp trang trí cổng, phòng khách, bàn thờ và phòng cô dâu"
 ],
 [
  "0-6",
  "Nhà gái",
  "Chốt số bàn ghế và người pha trà, phục vụ nước"
 ],
 [
  "0-7",
  "Nhà trai",
  "Chốt người đi cùng mẹ Minh và thứ tự đoàn"
 ],
 [
  "0-8",
  "Nhà trai",
  "Chuẩn bị lời xin dâu của mẹ Minh và lời phát biểu đại diện nhà trai"
 ],
 [
  "0-9",
  "Nhà trai",
  "Chốt người đón xe, đón đoàn nhà gái và hướng dẫn chỗ ngồi"
 ],
 [
  "0-10",
  "Nhà trai",
  "Sắp xếp trang trí cổng, phòng khách, bàn thờ, cầu thang"
 ],
 [
  "0-11",
  "Nhà trai",
  "Chốt số bàn ghế, trà nước và nhân sự phục vụ"
 ],
 [
  "0-12",
  "Nhà trai",
  "Tập trung đoàn lúc 07:05 và điểm danh trước 07:30"
 ],
 [
  "0-13",
  "Nhà trai",
  "Xác nhận nhà sẵn sàng đón dâu trước 08:50"
 ],
 [
  "0-14",
  "Xe & di chuyển",
  "Chốt xe hoa, tài xế, giờ đón và trang trí xe"
 ],
 [
  "0-15",
  "Xe & di chuyển",
  "Lập danh sách người đi từng xe cho cả ba chặng"
 ],
 [
  "0-16",
  "Xe & di chuyển",
  "Chốt vị trí dừng xe hoa, đỗ xe, chờ đoàn tại nhà gái"
 ],
 [
  "0-17",
  "Xe & di chuyển",
  "Xác nhận chỗ đỗ xe và điểm trả khách tại Seasons"
 ],
 [
  "0-18",
  "Xe & di chuyển",
  "Chốt người đưa bố mẹ và cô dâu chú rể về sau tiệc"
 ],
 [
  "0-19",
  "Cô dâu & chú rể",
  "Thử toàn bộ áo dài, váy, vest, giày và phụ kiện"
 ],
 [
  "0-20",
  "Cô dâu & chú rể",
  "Chốt makeup, làm tóc, giờ đến và người hỗ trợ dặm lại tại Seasons"
 ],
 [
  "0-21",
  "Cô dâu & chú rể",
  "Chốt có thay váy thứ hai hay không"
 ],
 [
  "0-22",
  "Cô dâu & chú rể",
  "Chốt cách chuyển váy, vest tới phòng thay đồ Seasons trước lễ"
 ],
 [
  "0-23",
  "Cô dâu & chú rể",
  "Xác nhận trang phục, giày và người hỗ trợ bố mẹ"
 ],
 [
  "0-24",
  "Cô dâu & chú rể",
  "Kiểm tra kích cỡ nhẫn và giao người giữ nhẫn tại Seasons"
 ],
 [
  "0-25",
  "Cô dâu & chú rể",
  "Ăn sáng, uống nước và bố trí nghỉ ngắn trước lễ"
 ],
 [
  "0-26",
  "Seasons – hợp đồng",
  "Chốt số mâm chính thức, mâm dự phòng và quy tắc tính mâm phát sinh"
 ],
 [
  "0-27",
  "Seasons – hợp đồng",
  "Chốt thực đơn, số người mỗi bàn, món chay và dị ứng"
 ],
 [
  "0-28",
  "Seasons – hợp đồng",
  "Chốt số lượng, loại và cách tính đồ uống"
 ],
 [
  "0-29",
  "Seasons – hợp đồng",
  "Đối chiếu phí hội trường, thuế, phí dịch vụ, phụ phí đồ uống/ngoài giờ"
 ],
 [
  "0-30",
  "Seasons – hợp đồng",
  "Xác nhận chi phí thiết bị bổ sung, điện, âm thanh và ánh sáng"
 ],
 [
  "0-31",
  "Seasons – hợp đồng",
  "Đặt suất ăn cho MC, nhạc công, makeup, ê-kíp hình ảnh"
 ],
 [
  "0-32",
  "Seasons – hợp đồng",
  "Chốt giờ bàn giao sảnh, sân khấu và phòng thay đồ"
 ],
 [
  "0-33",
  "Seasons – hợp đồng",
  "Xin đầu mối quản lý tiệc và kỹ thuật trực ngày cưới"
 ],
 [
  "0-34",
  "Seasons – hợp đồng",
  "Thống nhất chỉ lên món khi có cue khai tiệc 11:45 (hoặc giờ điều chỉnh)"
 ],
 [
  "0-35",
  "Seasons – đón khách",
  "Chốt backdrop, tên, ngày cưới, ánh sáng chụp ảnh"
 ],
 [
  "0-36",
  "Seasons – đón khách",
  "Chốt danh sách khách, sơ đồ bàn và phân khách hai gia đình"
 ],
 [
  "0-37",
  "Seasons – đón khách",
  "Bố trí người đón khách, hướng dẫn bàn, ghế chờ, ghế trẻ em"
 ],
 [
  "0-38",
  "Seasons – đón khách",
  "Chốt bàn phong bì, hai người quản lý và phương án bảo quản"
 ],
 [
  "0-39",
  "Seasons – sân khấu",
  "Chốt số chai champagne, tháp ly, bánh thật/mô hình và dao"
 ],
 [
  "0-40",
  "Seasons – sân khấu",
  "Chốt nhân viên đưa nhẫn, hoa, dao bánh, champagne và ly cho bố mẹ"
 ],
 [
  "0-41",
  "Seasons – sân khấu",
  "Xác nhận phương án điện dự phòng, an toàn sân khấu và lối thoát"
 ],
 [
  "0-42",
  "Seasons – sân khấu",
  "Thống nhất không tự thêm nghi thức ngoài lịch cưới"
 ],
 [
  "0-43",
  "Ban nhạc",
  "Chốt bản phối, đoạn bắt đầu và thời lượng Một Đời, Yellow, Golden Hour"
 ],
 [
  "0-44",
  "Ban nhạc",
  "Chốt Young and Beautiful, Perfect và các bài đón khách tự chọn"
 ],
 [
  "0-45",
  "Ban nhạc",
  "Chốt saxophone: Viva La Vida lúc cắt bánh, Vạn Vật Như Muốn Ta Bên Nhau lúc kết lễ"
 ],
 [
  "0-46",
  "Ban nhạc",
  "Chốt nhạc nền trao nhẫn, champagne và nhạc dùng tiệc"
 ],
 [
  "0-47",
  "Ban nhạc",
  "Yêu cầu technical rider: mic/pickup, mixer, monitor, DI, nguồn điện, dây"
 ],
 [
  "0-48",
  "Ban nhạc",
  "Đối chiếu thiết bị Seasons có sẵn và phân ai mang thiết bị còn thiếu"
 ],
 [
  "0-49",
  "Ban nhạc",
  "Chốt vị trí diễn đón khách và lễ chính; phương án di chuyển nhạc cụ"
 ],
 [
  "0-50",
  "Ban nhạc",
  "Chốt giờ đến setup/soundcheck trước 10:45; đề xuất 09:45–10:00"
 ],
 [
  "0-51",
  "Ban nhạc",
  "Chốt người phát backing track, nhạc nền và bản dự phòng offline"
 ],
 [
  "0-52",
  "Ban nhạc",
  "Chốt ghế cello, giá nhạc, ánh sáng bản nhạc, nước và chỗ cất nhạc cụ"
 ],
 [
  "0-53",
  "MC & kỹ thuật",
  "Chốt MC script 15 phút và tên bố mẹ hai bên"
 ],
 [
  "0-54",
  "MC & kỹ thuật",
  "Chốt thứ tự xuất hiện, vị trí đứng và người mở cửa"
 ],
 [
  "0-55",
  "MC & kỹ thuật",
  "Chỉ định một người phát cue thống nhất cho MC, nhạc và đèn"
 ],
 [
  "0-56",
  "MC & kỹ thuật",
  "Chốt lịch tổng duyệt và người bắt buộc tham gia"
 ],
 [
  "0-57",
  "MC & kỹ thuật",
  "Gửi cue sheet và bản nhạc cuối cho kỹ thuật"
 ],
 [
  "0-58",
  "MC & kỹ thuật",
  "Chốt phương án MC, mic, nhạc công hoặc điện gặp sự cố"
 ],
 [
  "0-59",
  "Ảnh & video",
  "Chốt số người chụp và chia ekip hai nhà; có người đến nhà gái trước"
 ],
 [
  "0-60",
  "Ảnh & video",
  "Gửi lịch và danh sách khoảnh khắc bắt buộc; thống nhất không chắn lối đi"
 ],
 [
  "0-61",
  "Ảnh & video",
  "Chốt danh sách nhóm ảnh, người gọi họ hàng vào chụp"
 ],
 [
  "0-62",
  "Ảnh & video",
  "Chốt phương án thu âm lời phát biểu và kết nối mixer tại Seasons nếu quay"
 ],
 [
  "0-63",
  "Ảnh & video",
  "Xác nhận xe di chuyển của ekip, thiết bị dự phòng, sao lưu và hạn bàn giao"
 ],
 [
  "0-64",
  "Dùng tiệc & tiễn khách",
  "Chốt thứ tự chúc rượu, người dẫn và đánh dấu bàn đã thăm"
 ],
 [
  "0-65",
  "Dùng tiệc & tiễn khách",
  "Chốt quà cảm ơn nếu có, người trao và người tiễn khách"
 ],
 [
  "0-66",
  "Dùng tiệc & tiễn khách",
  "Bố trí người xử lý khách muộn, khách ngồi nhầm và mâm phát sinh"
 ],
 [
  "0-67",
  "Dùng tiệc & tiễn khách",
  "Kiểm kê phong bì, đồ uống, số mâm và hóa đơn cuối tiệc"
 ],
 [
  "0-68",
  "Dùng tiệc & tiễn khách",
  "Thu gom đồ, hoàn trả đồ thuê, chốt thanh toán và xe về"
 ],
 [
  "1-1",
  "Nhà trai",
  "Cơi trầu xin dâu"
 ],
 [
  "1-2",
  "Nhà trai",
  "Hoa cưới"
 ],
 [
  "1-3",
  "Nhà trai",
  "Hoa cài áo chú rể"
 ],
 [
  "1-4",
  "Hai nhà",
  "Trang trí cổng, phòng khách và bàn thờ"
 ],
 [
  "1-5",
  "Hai nhà",
  "Ấm trà và chén sạch"
 ],
 [
  "1-6",
  "Hai nhà",
  "Trà, nước lọc, nước nóng"
 ],
 [
  "1-7",
  "Hai nhà",
  "Bánh kẹo, đồ ăn nhẹ"
 ],
 [
  "1-8",
  "Hai nhà",
  "Hương, bật lửa"
 ],
 [
  "1-9",
  "Hai nhà",
  "Đèn bổ sung, ổ điện và dây nối an toàn"
 ],
 [
  "1-10",
  "Hai nhà",
  "Loa nhỏ, micro và pin"
 ],
 [
  "1-11",
  "Xe",
  "Nước uống trên xe"
 ],
 [
  "1-12",
  "Minh",
  "Áo dài, quần, giày"
 ],
 [
  "1-13",
  "Minh",
  "Vest, sơ mi, cà vạt/nơ"
 ],
 [
  "1-14",
  "Minh",
  "Thắt lưng, tất, giày vest"
 ],
 [
  "1-15",
  "Minh",
  "Đồng hồ, khuy măng sét"
 ],
 [
  "1-16",
  "Minh",
  "Lược, sáp tóc, khăn tay, khử mùi"
 ],
 [
  "1-17",
  "Minh",
  "Sơ mi trắng và tất dự phòng"
 ],
 [
  "1-18",
  "Seasons – nghi thức",
  "Hai nhẫn cưới và hộp nhẫn"
 ],
 [
  "1-19",
  "Âm thanh",
  "Micro/pickup chuyên dụng cho nhạc công"
 ],
 [
  "1-20",
  "Âm thanh",
  "Nhạc nền trao nhẫn, champagne và dùng tiệc"
 ],
 [
  "1-21",
  "MC & điều phối",
  "Phương tiện liên lạc giữa hậu trường và kỹ thuật"
 ],
 [
  "1-22",
  "Ảnh & video",
  "Ảnh cổng và ảnh bàn"
 ],
 [
  "1-23",
  "Dùng tiệc",
  "Sơ đồ bàn"
 ],
 [
  "2-1",
  "01 – Mở buổi",
  "Điểm danh MC, quản lý Seasons, kỹ thuật, ban nhạc, người mở cửa, điều phối, ekip ảnh"
 ],
 [
  "2-2",
  "01 – Mở buổi",
  "Đọc lại lịch 11:30–11:45 và xác nhận không thêm tiết mục"
 ],
 [
  "2-3",
  "01 – Mở buổi",
  "Kiểm tra vị trí đón khách và cách chuyển nhạc cụ vào hội trường"
 ],
 [
  "2-4",
  "02 – Soundcheck",
  "Kiểm tra mic/pickup violin, loại kết nối và gain"
 ],
 [
  "2-5",
  "02 – Soundcheck",
  "Kiểm tra mic/pickup cello và vị trí thu"
 ],
 [
  "2-6",
  "02 – Soundcheck",
  "Kiểm tra mic saxophone, kể cả khi di chuyển nếu dùng wireless"
 ],
 [
  "2-7",
  "02 – Soundcheck",
  "Kiểm tra micro MC và micro dự phòng"
 ],
 [
  "2-8",
  "02 – Soundcheck",
  "Test mixer, từng kênh, DI và phantom nếu cần"
 ],
 [
  "2-9",
  "02 – Soundcheck",
  "Test loa chính từ các khu vực khách ngồi"
 ],
 [
  "2-10",
  "02 – Soundcheck",
  "Test monitor cho violin/cello/sax nếu sử dụng"
 ],
 [
  "2-11",
  "02 – Soundcheck",
  "Cân âm lượng violin + cello chơi chung"
 ],
 [
  "2-12",
  "02 – Soundcheck",
  "Cân âm lượng sax riêng và khi MC nói"
 ],
 [
  "2-13",
  "02 – Soundcheck",
  "Phát thử backing track, nhạc nền, file dự phòng offline"
 ],
 [
  "2-14",
  "02 – Soundcheck",
  "Kiểm tra điện, dây cố định, giá nhạc, ghế cello và ánh sáng đọc nhạc"
 ],
 [
  "2-15",
  "03 – Sân khấu",
  "Đi thử đường từ phòng thay đồ đến vị trí chờ và cửa hội trường"
 ],
 [
  "2-16",
  "03 – Sân khấu",
  "Kiểm tra thảm, bậc thang, lối đi với váy dài/giày cao"
 ],
 [
  "2-17",
  "03 – Sân khấu",
  "Đánh dấu vị trí bố mẹ, Minh, Thuỷ, MC, bánh và champagne"
 ],
 [
  "2-18",
  "03 – Sân khấu",
  "Tập thứ tự bố mẹ hai bên đi lên và vị trí đứng"
 ],
 [
  "2-19",
  "03 – Sân khấu",
  "Tập thao tác mở cửa, liên lạc người mở cửa với điều phối"
 ],
 [
  "2-20",
  "03 – Sân khấu",
  "Tập vị trí photographer/videographer ở cửa và sân khấu"
 ],
 [
  "2-21",
  "04 – Chạy chương trình",
  "Tập chuyển nhạc đón khách từ violin/cello sang sax và ngược lại"
 ],
 [
  "2-22",
  "04 – Chạy chương trình",
  "Tập cue MC ổn định khách lúc 11:25 và xác nhận mọi người sẵn sàng"
 ],
 [
  "2-23",
  "04 – Chạy chương trình",
  "11:30: MC mở đầu, giảm đèn hội trường"
 ],
 [
  "2-24",
  "04 – Chạy chương trình",
  "11:31: Một Đời – bố mẹ xuất hiện"
 ],
 [
  "2-25",
  "04 – Chạy chương trình",
  "11:32: Yellow – Minh xuất hiện"
 ],
 [
  "2-26",
  "04 – Chạy chương trình",
  "11:34: Golden Hour – Thuỷ xuất hiện"
 ],
 [
  "2-27",
  "04 – Chạy chương trình",
  "Tập Minh đón Thuỷ, chỉnh tà váy/veil, bàn giao hoa"
 ],
 [
  "2-28",
  "04 – Chạy chương trình",
  "11:37: Người giữ nhẫn đưa hộp; tập thứ tự trao nhẫn"
 ],
 [
  "2-29",
  "04 – Chạy chương trình",
  "Tập cue nụ hôn, ánh sáng và khoảng dừng MC"
 ],
 [
  "2-30",
  "04 – Chạy chương trình",
  "11:39: Viva La Vida – saxophone lúc cắt bánh"
 ],
 [
  "2-31",
  "04 – Chạy chương trình",
  "11:41: Mô phỏng đưa chai, rót tháp ly và phát 6 ly"
 ],
 [
  "2-32",
  "04 – Chạy chương trình",
  "11:43: MC mời nâng ly, đèn sáng dần"
 ],
 [
  "2-33",
  "04 – Chạy chương trình",
  "11:45: Vạn Vật Như Muốn Ta Bên Nhau – sax; cúi chào, xuống sân khấu"
 ],
 [
  "2-34",
  "04 – Chạy chương trình",
  "Bấm giờ toàn bộ lượt chạy; điều chỉnh đoạn nhạc, lời MC nếu quá 15 phút"
 ],
 [
  "2-35",
  "05 – Sự cố",
  "Giả lập cô dâu/bố mẹ chưa sẵn sàng khi đến cue"
 ],
 [
  "2-36",
  "05 – Sự cố",
  "Giả lập micro MC mất tiếng, mic nhạc cụ hỏng hoặc hú"
 ],
 [
  "2-37",
  "05 – Sự cố",
  "Giả lập backing track lỗi hoặc nhạc công chưa sẵn sàng"
 ],
 [
  "2-38",
  "05 – Sự cố",
  "Diễn tập người giữ nhẫn không ở vị trí"
 ],
 [
  "2-39",
  "05 – Sự cố",
  "Thống nhất xử lý ly vỡ, đồ uống đổ, váy vướng, khách ngã"
 ],
 [
  "2-40",
  "05 – Sự cố",
  "Thống nhất xử lý mất điện, khách đến muộn hoặc lễ bắt đầu trễ"
 ],
 [
  "2-41",
  "06 – Chốt buổi",
  "Ghi lỗi cần sửa, người chịu trách nhiệm và hạn kiểm tra lại"
 ],
 [
  "2-42",
  "06 – Chốt buổi",
  "Xác nhận danh sách thiết bị cuối và giờ setup 24/12"
 ],
 [
  "2-43",
  "06 – Chốt buổi",
  "Gửi lại cue sheet cuối, MC script và sơ đồ sân khấu cho các bên"
 ],
 [
  "2-44",
  "06 – Chốt buổi",
  "Chốt kiểm tra nhanh ngày cưới trước 10:45 và lần cuối 11:20"
 ]
];
const STATUS = [["Chưa làm","Đang làm","Chờ xác nhận","Hoàn thành","Không áp dụng"],["Chưa làm","Đã đặt / đang chuẩn bị","Đã có","Đã đóng gói / bàn giao","Không áp dụng"],["Chưa làm","Đạt","Cần sửa","Không áp dụng"]];
function setup(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 if(!ss) throw new Error("Run setup from a spreadsheet-bound script.");
 const p=PropertiesService.getScriptProperties();
 if(p.getProperty("SHEET_ID")&&p.getProperty("SHEET_ID")!==ss.getId())throw new Error("Already linked to another sheet.");
 p.setProperty("SHEET_ID",ss.getId());
 if(!p.getProperty("ACCESS_KEY"))p.setProperty("ACCESS_KEY",Utilities.getUuid()+Utilities.getUuid());
 let sh=ss.getSheetByName("Wedding progress");
 if(!sh){sh=ss.insertSheet("Wedding progress");sh.getRange(1,1,1,6).setValues([["ID","Nhóm","Nội dung","Trạng thái","Cập nhật","Mã lần lưu"]]);sh.getRange(2,1,CATALOG.length,3).setValues(CATALOG);sh.setFrozenRows(1);sh.getRange("A1:F1").setBackground("#733d50").setFontColor("#ffffff").setFontWeight("bold");sh.setColumnWidth(3,480);sh.setColumnWidth(4,180);sh.setColumnWidth(5,170);}
 SpreadsheetApp.getUi().alert("Mã đồng bộ (giữ riêng, không đăng công khai):\n"+p.getProperty("ACCESS_KEY"));
}
function sheet_(){const id=PropertiesService.getScriptProperties().getProperty("SHEET_ID");if(!id)throw new Error("Run setup first.");return SpreadsheetApp.openById(id).getSheetByName("Wedding progress");}
function valid_(key){const expected=PropertiesService.getScriptProperties().getProperty("ACCESS_KEY");return !!expected&&typeof key==="string"&&key===expected;}
function output_(o,callback){let json=JSON.stringify(o);if(callback&&/^wcc_[a-zA-Z0-9_]{1,100}$/.test(callback))return ContentService.createTextOutput(callback+"("+json+");").setMimeType(ContentService.MimeType.JAVASCRIPT);return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);}
function doGet(e){let p=e.parameter||{};try{if(!valid_(p.key))return output_({ok:false,error:"Invalid access key"},p.callback);let sh=sheet_(),a=sh.getRange(2,1,CATALOG.length,6).getValues(),out={};a.forEach(r=>{let i=+String(r[0]).split("-")[0];if(STATUS[i]&&STATUS[i].includes(r[3]))out[r[0]]={status:r[3],request:String(r[5]||"")};});return output_({ok:true,items:out},p.callback);}catch(err){return output_({ok:false,error:"Sheet unavailable"},p.callback);}}
function doPost(e){let lock=LockService.getScriptLock();try{let p=JSON.parse(e.postData.contents||"{}");if(!valid_(p.key))return output_({ok:false,error:"Invalid access key"});if(!Array.isArray(p.updates)||p.updates.length>135)return output_({ok:false,error:"Invalid updates"});let ids=Object.fromEntries(CATALOG.map((r,i)=>[r[0],i+2]));for(let u of p.updates){let kind=+String(u.id).split("-")[0];if(!Object.prototype.hasOwnProperty.call(ids,u.id)||!STATUS[kind]||!STATUS[kind].includes(u.status)||typeof u.request!=="string"||!/^wcc_[a-zA-Z0-9_]{1,100}$/.test(u.request))return output_({ok:false,error:"Invalid item"});}
 lock.waitLock(10000);let sh=sheet_();for(let u of p.updates){let row=ids[u.id];if(sh.getRange(row,1).getValue()!==u.id)throw new Error("Row moved");let range=sh.getRange(row,4,1,3);if(String(range.getValues()[0][2])!==u.request)range.setValues([[u.status,new Date(),u.request]]);}SpreadsheetApp.flush();return output_({ok:true});}catch(err){return output_({ok:false,error:"Write failed"});}finally{if(lock.hasLock())lock.releaseLock();}}
