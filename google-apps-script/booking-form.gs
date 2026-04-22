// Google Apps Script để lưu dữ liệu form Booking.tsx vào Google Sheet "FWFxConcung" -> tab "1T"
const BOOKING_SHEET_ID = "1ERGyk6QoJ1_Q-SVsOuF37kWzyy4bH4_J0E3xiBCrfqg";
const BOOKING_TAB_NAME = "1T";
const BOOKING_HEADER = [
  "Thời điểm nhận",
  "Tên khách hàng",
  "Số điện thoại",
  "Email",
  "Chi nhánh đã chọn",
  "Voucher ưu đãi",
  "Ghi chú từ khách"
];

/**
 * Entry point cho Web App. Nhận payload JSON từ Booking.tsx và ghi xuống Google Sheet.
 */
function doPost(e) {
  const payload = parsePayload(e?.postData?.contents);
  if (!payload) {
    return json({ success: false, error: "Payload trống hoặc không hợp lệ" });
  }

  const { name, phone, email, branch, voucher, notes } = payload;
  if (!name?.trim() || !phone?.trim() || !voucher?.trim()) {
    return json({
      success: false,
      error: "Thiếu ít nhất tên, số điện thoại và voucher"
    });
  }

  try {
    const sheet = openBookingSheet();
    ensureHeaderRow(sheet);

    const timestamp = new Date();
    const sanitizedRow = [
      timestamp,
      name.trim(),
      phone.trim(),
      (email || "").trim(),
      (branch || "").trim(),
      voucher.trim(),
      (notes || "").trim()
    ];

    sheet.appendRow(sanitizedRow);

    return json({
      success: true,
      message: "Dữ liệu booking đã được lưu",
      timestamp: timestamp.toISOString()
    });
  } catch (error) {
    return json({ success: false, error: String(error) });
  }
}

/**
 * Đảm bảo tab tồn tại và trả về Sheet object.
 */
function openBookingSheet() {
  if (BOOKING_SHEET_ID.includes("REPLACE_WITH")) {
    throw new Error(
      "Chưa điền SHOP ID thực tế của sheet FWFxConcung vào BOOKING_SHEET_ID"
    );
  }

  const book = SpreadsheetApp.openById(BOOKING_SHEET_ID);
  let sheet = book.getSheetByName(BOOKING_TAB_NAME);
  if (!sheet) {
    sheet = book.insertSheet(BOOKING_TAB_NAME);
  }
  if (!sheet) {
    sheet = book.getSheets().find((s) => s.getName() === BOOKING_TAB_NAME) || null;
  }
  if (!sheet) {
    throw new Error(`Không thể tạo hoặc mở tab "${BOOKING_TAB_NAME}"`);
  }
  return sheet;
}

/**
 * Nếu chưa có header thì ghi header đầu bảng.
 */
function ensureHeaderRow(sheet) {
  if (!sheet) {
    throw new Error("Không thể truy cập tab booking: sheet không tồn tại");
  }

  const headerRange = sheet.getRange(1, 1, 1, BOOKING_HEADER.length);
  const firstRowValues = headerRange.getValues()[0];
  const hasHeader =
    firstRowValues.some((cell) =>
      typeof cell === "string" ? cell.trim().length > 0 : cell !== "" && cell !== null
    );

  if (!hasHeader) {
    headerRange.setValues([BOOKING_HEADER]);
    sheet.setFrozenRows(1);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#FCE7F4");
  }
}

function parsePayload(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
