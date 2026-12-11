import type { ComponentDocEntry, ComponentEnhancement } from './types'

/**
 * Rich, plain-language capabilities, real ERP use cases, and interactive Live Scenario Presets
 * for UIForge Core components — helps visitors understand what each component actually solves.
 */
export const COMPONENT_ENHANCEMENTS: Record<string, ComponentEnhancement> = {
  'forge-table': {
    whenToUse: {
      vi: 'Dùng cho mọi màn hình danh sách chứng từ, bảng chi tiết dòng hàng (Master-Detail), hoặc màn hình nhập liệu nhanh theo dạng bảng tính như Excel.',
      en: 'Use for document list screens, Master-Detail line-item grids, or spreadsheet-style rapid data entry.',
    },
    capabilities: [
      {
        vi: 'Chỉnh sửa trực tiếp ngay trên ô (Inline Editing) kèm kiểm tra điều kiện khóa sửa từng dòng (disabledExp).',
        en: 'Inline cell editing with per-row conditional lock expressions (disabledExp).',
      },
      {
        vi: 'Ghim cột cố định bên trái và bên phải (Frozen Left / Sticky Right) khi bảng có nhiều cột.',
        en: 'Frozen Left and Sticky Right columns for wide enterprise tables.',
      },
      {
        vi: 'Gom nhóm dữ liệu theo cột kèm tính tổng phụ (Group By + Subtotals) và dòng tổng cuối bảng (Summary Row).',
        en: 'Dynamic Group By with numeric subtotals and a bottom Summary Row.',
      },
      {
        vi: 'Định dạng màu sắc từng dòng hoặc từng ô theo quy tắc dữ liệu (formatRow / formatCell).',
        en: 'Conditional row and cell highlighting via declarative rules (formatRow / formatCell).',
      },
      {
        vi: 'Hỗ trợ phím tắt thao tác nhanh F1–F6, sao chép từ ô phía trên (Ctrl+D), dán trực tiếp từ Excel, xuất Excel tùy chọn cột và in PDF.',
        en: 'Desktop ERP shortcuts (F1–F6), Ctrl+D copy-above, Excel clipboard paste, selective Excel export, and PDF print.',
      },
    ],
    scenarios: [
      {
        id: 'inline-edit',
        label: { vi: 'Sửa trực tiếp & Dòng tổng', en: 'Inline Edit & Summary' },
        summary: {
          vi: 'Nhấp đúp hoặc gõ thẳng vào ô để sửa số liệu; dòng tổng tự tính lại tức thì.',
          en: 'Edit values directly inside cells while the summary footer recalculates automatically.',
        },
        propsPatch: {
          label: 'CHI TIẾT ĐƠN HÀNG (Sửa trực tiếp)',
          groupBy: '',
          formatRow: '',
        },
      },
      {
        id: 'conditional-highlight',
        label: { vi: 'Tô màu điều kiện & Ghim cột', en: 'Conditional Rules & Frozen Col' },
        summary: {
          vi: 'Tự động đánh dấu dòng quá hạn / giá trị cao bằng formatRow và formatCell.',
          en: 'Automatically highlights high-value or overdue rows via formatRow and formatCell.',
        },
        propsPatch: {
          label: 'THEO DÕI CÔNG NỢ & CẢNH BÁO',
          formatRow: "status == 'Quá hạn' || total > 50000000 ? 'bg-amber-500/15' : ''",
          columns: [
            { key: 'code', title: 'Mã chứng từ', width: '140px', frozen: true, sortable: true, order: 1 },
            { key: 'partner', title: 'Đối tác', width: '220px', editable: true, sortable: true, order: 2 },
            { key: 'qty', title: 'Số lượng', width: '100px', componentType: 'Number', editable: true, isSummary: true, align: 'right', order: 3 },
            {
              key: 'total',
              title: 'Thành tiền (VNĐ)',
              width: '170px',
              componentType: 'Number',
              isSummary: true,
              align: 'right',
              sticky: 'right',
              formatCell: "total > 50000000 ? 'text-amber-600 dark:text-amber-400 font-bold' : ''",
              order: 4,
            },
            { key: 'status', title: 'Trạng thái', width: '130px', order: 5 },
          ],
          rows: [
            { id: 1, code: 'PO-2026-001', partner: 'VietStar Retail JSC', qty: 12, total: 28500000, status: 'Đang xử lý' },
            { id: 2, code: 'PO-2026-002', partner: 'Mekong Distribution', qty: 40, total: 96000000, status: 'Quá hạn' },
            { id: 3, code: 'PO-2026-003', partner: 'Alpha Healthcare', qty: 25, total: 64200000, status: 'Chờ duyệt' },
            { id: 4, code: 'PO-2026-004', partner: 'Sunrise Manufacturing', qty: 8, total: 14800000, status: 'Hoàn tất' },
          ],
        },
      },
      {
        id: 'group-by',
        label: { vi: 'Gom nhóm theo Trạng thái', en: 'Group By Status' },
        summary: {
          vi: 'Gom các dòng theo nhóm và tự động tính tổng phụ cho từng nhóm.',
          en: 'Groups rows by status with automatic per-group subtotals.',
        },
        propsPatch: {
          label: 'BÁO CÁO ĐƠN HÀNG THEO NHÓM',
          groupBy: 'status',
          columns: [
            { key: 'code', title: 'Mã phiếu', width: '140px', sortable: true, order: 1 },
            { key: 'partner', title: 'Khách hàng', width: '210px', order: 2 },
            { key: 'qty', title: 'SL', width: '90px', componentType: 'Number', isSummary: true, align: 'right', order: 3 },
            { key: 'total', title: 'Giá trị', width: '150px', componentType: 'Number', isSummary: true, align: 'right', order: 4 },
            { key: 'status', title: 'Trạng thái', width: '130px', order: 5 },
          ],
          rows: [
            { id: 1, code: 'SO-101', partner: 'VietStar Retail JSC', qty: 10, total: 24000000, status: 'Đã duyệt' },
            { id: 2, code: 'SO-102', partner: 'Alpha Healthcare', qty: 15, total: 36500000, status: 'Đã duyệt' },
            { id: 3, code: 'SO-103', partner: 'Mekong Distribution', qty: 6, total: 12000000, status: 'Chờ duyệt' },
            { id: 4, code: 'SO-104', partner: 'Nordic Supply', qty: 20, total: 48000000, status: 'Chờ duyệt' },
          ],
        },
      },
    ],
  },

  'forge-select': {
    whenToUse: {
      vi: 'Dùng khi cần chọn danh mục từ cơ sở dữ liệu (Khách hàng, Nhà cung cấp, Sản phẩm, Kho...) có nhiều cột thông tin để tránh nhầm lẫn mã trùng tên.',
      en: 'Use when selecting database master records (Customers, Vendors, Products) where multi-column context prevents picking the wrong item.',
    },
    capabilities: [
      {
        vi: 'Hiển thị bảng chọn nhiều cột (Multi-Column Dropdown) kèm lọc tìm kiếm ngay khi gõ.',
        en: 'Multi-column tabular dropdown with instant search filtering.',
      },
      {
        vi: 'Định dạng chuỗi hiển thị linh hoạt bằng template formatData (ví dụ: "{code} — {name}").',
        en: 'Flexible display formatting via formatData templates (e.g. "{code} — {name}").',
      },
      {
        vi: 'Hỗ trợ lấy dữ liệu động từ Entity DB (kèm bộ lọc OData), tự động điền các ô liên quan (Auto-Populate) và danh sách tĩnh cho enum cố định.',
        en: 'Supports live Entity DB binding (with OData filters), auto-populating sibling fields, and static enum options.',
      },
    ],
    scenarios: [
      {
        id: 'multi-column',
        label: { vi: 'Bảng chọn nhiều cột (DB)', en: 'Multi-Column DB Lookup' },
        summary: {
          vi: 'Hiển thị cùng lúc Mã, Tên và Quốc gia/Thành phố giúp chọn chính xác.',
          en: 'Shows Code, Name, and City simultaneously for accurate selection.',
        },
        propsPatch: {
          label: 'Nhà cung cấp (Multi-Column)',
          reference: 'Vendor',
          formatData: '{code} — {name}',
          options: undefined,
          dropdownColumns: [
            { key: 'code', title: 'Mã NCC', width: '95px' },
            { key: 'name', title: 'Tên đối tác', width: '210px' },
            { key: 'city', title: 'Thành phố', width: '120px' },
          ],
        },
      },
      {
        id: 'static-enum',
        label: { vi: 'Danh sách trạng thái tĩnh', en: 'Static Enum Options' },
        summary: {
          vi: 'Dùng mảng options cố định cho các trạng thái hoặc phân loại ngắn không cần bảng DB riêng.',
          en: 'Uses fixed static options for short enums that do not require a separate database table.',
        },
        propsPatch: {
          label: 'Mức độ ưu tiên',
          reference: '',
          dropdownColumns: [],
          options: [
            { value: 'low', label: 'Thấp — Xử lý trong tuần' },
            { value: 'normal', label: 'Bình thường — Trong 48 giờ' },
            { value: 'high', label: 'Cao — Ưu tiên trong ngày' },
            { value: 'urgent', label: 'Khẩn cấp — Xử lý ngay' },
          ],
          value: 'normal',
        },
      },
    ],
  },

  'forge-multiselect': {
    whenToUse: {
      vi: 'Dùng khi một trường nghiệp vụ cho phép gắn nhiều nhãn, nhiều khu vực, nhiều vai trò hoặc nhiều danh mục cùng lúc.',
      en: 'Use when a single field allows assigning multiple tags, regions, roles, or categories at once.',
    },
    capabilities: [
      {
        vi: 'Chọn nhiều mục hiển thị dạng thẻ (chips/tags) gọn gàng, dễ bấm gỡ từng mục.',
        en: 'Multi-item selection displayed as removable tag chips.',
      },
      {
        vi: 'Hỗ trợ chọn tất cả / xóa nhanh và xuất giá trị dạng mảng hoặc chuỗi phân cách dấu phẩy (valueMode).',
        en: 'Supports select-all, quick clear, and array or CSV string output modes.',
      },
      {
        vi: 'Kết nối được cả danh mục động từ Entity DB lẫn mảng tùy chọn tĩnh.',
        en: 'Works with both live Entity DB datasets and static option lists.',
      },
    ],
    scenarios: [
      {
        id: 'roles-tags',
        label: { vi: 'Chọn nhiều phòng ban', en: 'Multi-Department Tags' },
        summary: {
          vi: 'Thử bấm mở danh sách để chọn hoặc gỡ nhiều mục cùng lúc.',
          en: 'Open the dropdown to toggle multiple items and watch the live output below.',
        },
        propsPatch: {
          label: 'Phòng ban nhận thông báo',
          options: [
            { value: 'SALES', label: 'Kinh doanh' },
            { value: 'OPS', label: 'Vận hành' },
            { value: 'ACC', label: 'Kế toán' },
            { value: 'WH', label: 'Kho vận' },
            { value: 'HR', label: 'Nhân sự' },
          ],
          value: ['SALES', 'OPS'],
        },
      },
    ],
  },

  'forge-advanced-filter': {
    whenToUse: {
      vi: 'Đặt phía trên màn hình danh sách hoặc báo cáo để người dùng tự kết hợp nhiều điều kiện lọc nâng cao mà lập trình viên không phải viết tay từng ô lọc.',
      en: 'Place above list screens or reports so end users can compose multi-criteria filters without hand-coded filter forms.',
    },
    capabilities: [
      {
        vi: 'Tự động sinh chuỗi truy vấn OData $filter hợp lệ (eq, ne, contains, gt, lt, ge, le) gửi thẳng xuống Backend Core.',
        en: 'Automatically builds valid OData $filter expressions ready for the Backend Core API.',
      },
      {
        vi: 'Cho phép thêm/xóa nhiều dòng điều kiện AND/OR trực quan ngay trên giao diện.',
        en: 'Add or remove multiple AND/OR filter conditions visually.',
      },
      {
        vi: 'Tự điều chỉnh toán tử phù hợp theo kiểu dữ liệu của từng trường (chữ, số, ngày).',
        en: 'Adapts available operators automatically by field type (string, number, date).',
      },
    ],
  },

  'forge-date-range': {
    whenToUse: {
      vi: 'Dùng cho màn hình báo cáo doanh thu, sổ quỹ, lịch sử giao dịch hoặc lọc chứng từ theo kỳ (Hôm nay, Tuần này, Tháng này, Quý này).',
      en: 'Use on financial reports, ledgers, transaction histories, or period-based document filters.',
    },
    capabilities: [
      {
        vi: 'Tích hợp sẵn các nút chọn nhanh kỳ báo cáo (Hôm nay, 7 ngày qua, Tháng này, Quý này, Năm nay).',
        en: 'Built-in quick period presets (Today, Last 7 Days, This Month, This Quarter, This Year).',
      },
      {
        vi: 'Chuẩn hóa ngày bắt đầu — kết thúc và tự kiểm tra tính hợp lệ của khoảng ngày.',
        en: 'Standardizes start and end dates with automatic range validation.',
      },
    ],
  },

  'forge-barcode': {
    whenToUse: {
      vi: 'Dùng trên phiếu nhập/xuất kho, tem nhãn sản phẩm, thẻ tài sản hoặc phiếu giao nhận cần quét bằng máy đọc mã vạch / điện thoại.',
      en: 'Use on warehouse slips, product labels, asset tags, or delivery receipts scanned by barcode readers or phones.',
    },
    capabilities: [
      {
        vi: 'Kết xuất trực tiếp SVG sắc nét ở cả 2 chuẩn Code128 (mã vạch 1D) và QR Code (2D) ngay phía trình duyệt, không phụ thuộc server.',
        en: 'Renders crisp vector SVG for both Code128 (1D) and QR Code (2D) entirely client-side.',
      },
      {
        vi: 'Tự động cập nhật mã tức thì theo dữ liệu đang liên kết (dataBinding.fieldName) và sẵn sàng in ấn.',
        en: 'Updates live from bound field values and prints sharply at any resolution.',
      },
    ],
    scenarios: [
      {
        id: 'code128',
        label: { vi: 'Mã vạch Code128 (1D)', en: 'Code128 Barcode (1D)' },
        summary: { vi: 'Phù hợp in tem mã hàng, mã phiếu kho.', en: 'Ideal for SKU labels and warehouse slips.' },
        propsPatch: { barcodeMode: 'code128', value: 'UIF-2026-00881', showText: true, label: 'Mã vạch chứng từ (Code128)' },
      },
      {
        id: 'qr',
        label: { vi: 'Mã QR Code (2D)', en: 'QR Code (2D)' },
        summary: { vi: 'Phù hợp quét tra cứu nhanh trên điện thoại hoặc hóa đơn điện tử.', en: 'Ideal for mobile scanning and e-invoices.' },
        propsPatch: { barcodeMode: 'qr', value: 'https://uiforge.app/verify/INV-2026-00881', showText: true, label: 'Mã QR tra cứu nhanh' },
      },
    ],
  },

  'forge-status-badge': {
    whenToUse: {
      vi: 'Hiển thị trực quan trạng thái đơn hàng, trạng thái phê duyệt, tình trạng thanh toán hoặc mức cảnh báo bằng màu sắc đồng nhất.',
      en: 'Visually communicate order status, approval state, payment state, or severity with consistent semantic colors.',
    },
    capabilities: [
      {
        vi: 'Ánh xạ tự động giá trị dữ liệu sang màu sắc & nhãn hiển thị qua statusMap.',
        en: 'Maps raw status values to semantic colors and labels via statusMap.',
      },
      {
        vi: 'Tự động giữ độ tương phản chuẩn trên cả giao diện Sáng và Tối.',
        en: 'Maintains readable contrast automatically in both Light and Dark themes.',
      },
    ],
    scenarios: [
      {
        id: 'approved',
        label: { vi: 'Đã phê duyệt', en: 'Approved' },
        summary: { vi: 'Trạng thái thành công (xanh lá).', en: 'Success state badge.' },
        propsPatch: { value: 'Approved', label: 'Trạng thái duyệt' },
      },
      {
        id: 'pending',
        label: { vi: 'Chờ duyệt', en: 'Pending' },
        summary: { vi: 'Trạng thái chờ xử lý (vàng hổ phách).', en: 'Warning/pending state badge.' },
        propsPatch: { value: 'Pending', label: 'Trạng thái duyệt' },
      },
      {
        id: 'rejected',
        label: { vi: 'Từ chối', en: 'Rejected' },
        summary: { vi: 'Trạng thái từ chối / lỗi (đỏ).', en: 'Danger/rejected state badge.' },
        propsPatch: { value: 'Rejected', label: 'Trạng thái duyệt' },
      },
    ],
  },

  'forge-textbox': {
    whenToUse: {
      vi: 'Trường nhập liệu cơ bản cho mã chứng từ, tên đối tác, email, số điện thoại... trong mọi biểu mẫu quản trị.',
      en: 'Core single-line input for codes, names, emails, or phone numbers across any business form.',
    },
    capabilities: [
      {
        vi: 'Liên kết 2 chiều tự động với Form DataEngine, hỗ trợ báo lỗi validation trực tiếp dưới ô nhập.',
        en: 'Two-way Form DataEngine binding with inline validation error display.',
      },
      {
        vi: 'Tự thích ứng vị trí nhãn (Trái / Trên / Dưới) và mật độ giao diện theo cấu hình Theme toàn cục.',
        en: 'Adapts label position (Left / Top / Bottom) and density from the global Theme Engine.',
      },
      {
        vi: 'Hỗ trợ ẩn/hiện và khóa sửa tự động theo biểu thức nghiệp vụ (showExp / disabledExp) và phân quyền cột RBAC.',
        en: 'Supports declarative showExp/disabledExp rules and 3-tier RBAC read-only enforcement.',
      },
    ],
    scenarios: [
      {
        id: 'standard',
        label: { vi: 'Nhập chuẩn & Bắt buộc', en: 'Required Input' },
        summary: { vi: 'Hiển thị dấu * bắt buộc nhập và gợi ý placeholder.', en: 'Shows required indicator and placeholder.' },
        propsPatch: { label: 'Mã khách hàng', value: 'CUS-2026-001', required: true, disabled: false, readOnly: false, validationError: '' },
      },
      {
        id: 'validation-error',
        label: { vi: 'Hiển thị lỗi kiểm tra', en: 'Validation Error State' },
        summary: { vi: 'Minh họa trạng thái báo lỗi khi người dùng nhập sai định dạng.', en: 'Shows how inline validation errors appear.' },
        propsPatch: { label: 'Mã số thuế', value: '01012', required: true, disabled: false, validationError: 'Mã số thuế phải gồm 10 hoặc 13 chữ số.' },
      },
      {
        id: 'readonly-lock',
        label: { vi: 'Chế độ khóa sửa (ReadOnly)', en: 'Locked / Read-Only' },
        summary: { vi: 'Dùng cho mã chứng từ tự sinh hoặc trường chỉ đọc theo phân quyền.', en: 'Used for auto-generated codes or RBAC read-only fields.' },
        propsPatch: { label: 'Số chứng từ (Tự động)', value: 'INV-202612-0042', required: false, disabled: true, validationError: '' },
      },
    ],
  },

  'forge-number': {
    whenToUse: {
      vi: 'Dùng cho mọi trường số lượng, đơn giá, thành tiền, thuế suất, tỷ giá cần độ chính xác thập phân và phân cách hàng nghìn.',
      en: 'Use for quantities, unit prices, totals, tax rates, and exchange rates requiring decimal precision and thousands separators.',
    },
    capabilities: [
      {
        vi: 'Tự động định dạng phân cách hàng nghìn và khống chế số chữ số thập phân (precision).',
        en: 'Automatic thousands formatting with configurable decimal precision.',
      },
      {
        vi: 'Căn lề phải theo chuẩn kế toán (tabular-nums) giúp đối chiếu cột số dễ dàng.',
        en: 'Accounting-friendly numeric alignment with tabular figures.',
      },
    ],
  },

  'forge-section': {
    whenToUse: {
      vi: 'Chia một màn hình phức tạp thành các phân khu rõ ràng (Thông tin chung, Thanh toán, Ghi chú) có thể thu gọn để giảm rối mắt.',
      en: 'Split complex forms into clear collapsible blocks (General Info, Billing, Notes) to reduce visual clutter.',
    },
    capabilities: [
      {
        vi: 'Mặc định chia lưới 12 cột linh hoạt — mỗi trường con chỉ cần khai báo colSpan (3, 4, 6, 12) là tự xếp hàng ngay ngắn.',
        en: '12-column responsive grid layout where child fields simply declare colSpan (3, 4, 6, 12).',
      },
      {
        vi: 'Hỗ trợ đóng/mở gọn phân khu (collapsible) và chuyển đổi nhanh giữa CSS Grid và Flexbox.',
        en: 'Supports collapsible headers and switching between CSS Grid and Flexbox layouts.',
      },
    ],
  },

  'forge-chart': {
    whenToUse: {
      vi: 'Xây dựng màn hình Dashboard tổng quan doanh thu, sản lượng, tỷ trọng trạng thái trực tiếp từ Entity DB mà không cần viết biểu đồ thủ công.',
      en: 'Build KPI and summary dashboards bound directly to Entity datasets without hand-coding charts.',
    },
    capabilities: [
      {
        vi: 'Hỗ trợ nhiều loại biểu đồ (Cột, Đường, Tròn...) chuyển đổi chỉ bằng 1 thuộc tính chartType.',
        en: 'Switch between Bar, Line, and Pie chart types via a single chartType property.',
      },
      {
        vi: 'Liên kết trực tiếp vào nguồn dữ liệu Entity DB thông qua reference, labelField và valueField.',
        en: 'Binds directly to Entity datasets using reference, labelField, and valueField.',
      },
    ],
    scenarios: [
      {
        id: 'bar',
        label: { vi: 'Biểu đồ cột (Bar)', en: 'Bar Chart' },
        summary: { vi: 'So sánh giá trị giữa các kỳ hoặc danh mục.', en: 'Compare values across periods or categories.' },
        propsPatch: { chartType: 'bar', title: 'Doanh thu theo quý (Tỷ VNĐ)' },
      },
      {
        id: 'line',
        label: { vi: 'Biểu đồ đường (Line)', en: 'Line Chart' },
        summary: { vi: 'Theo dõi xu hướng tăng trưởng theo thời gian.', en: 'Track trends over time.' },
        propsPatch: { chartType: 'line', title: 'Xu hướng đơn hàng theo tháng' },
      },
      {
        id: 'pie',
        label: { vi: 'Biểu đồ tròn (Pie)', en: 'Pie Chart' },
        summary: { vi: 'Xem tỷ trọng phân bổ theo nhóm.', en: 'Visualize share distribution across groups.' },
        propsPatch: { chartType: 'pie', title: 'Tỷ trọng theo khu vực' },
      },
    ],
  },

  'forge-audit-timeline': {
    whenToUse: {
      vi: 'Nhúng vào tab Lịch sử của mọi chứng từ quan trọng để truy vết ai đã tạo, sửa, phê duyệt hay từ chối vào lúc nào và vì lý do gì.',
      en: 'Embed in the History tab of critical business records to trace who created, updated, approved, or rejected and why.',
    },
    capabilities: [
      {
        vi: 'Hiển thị mạch thời gian rõ ràng: người thao tác, thời điểm, hành động và lý do thay đổi (ReasonOfChange UTF-8).',
        en: 'Clear chronological feed with actor, timestamp, action type, and ReasonOfChange.',
      },
      {
        vi: 'Tự động tải dữ liệu từ bảng AuditLogs của Backend Core theo entityName và recordId.',
        en: 'Loads audit trails automatically from Core AuditLogs by entityName and recordId.',
      },
    ],
  },

  'forge-comment-thread': {
    whenToUse: {
      vi: 'Cho phép các phòng ban trao đổi, nhắc tên đồng nghiệp (@mention) ngay trên từng phiếu/đơn hàng thay vì phải nhắn rời rạc qua ứng dụng chat ngoài.',
      en: 'Enable team discussions with @mentions directly on each business record instead of scattered external chats.',
    },
    capabilities: [
      {
        vi: 'Tự động nhận diện và làm nổi bật thẻ @mention người dùng trong nội dung bình luận.',
        en: 'Automatically parses and highlights @mentions in comments.',
      },
      {
        vi: 'Gắn chặt lịch sử trao đổi vào đúng bản ghi nghiệp vụ để dễ tra soát sau này.',
        en: 'Keeps discussion history permanently linked to the exact business record.',
      },
    ],
  },

  'forge-rich-text': {
    whenToUse: {
      vi: 'Dùng cho nội dung hợp đồng, điều khoản thanh toán, mô tả sản phẩm chi tiết hoặc thông báo nội bộ cần định dạng văn bản.',
      en: 'Use for contract terms, detailed product descriptions, or formatted internal announcements.',
    },
    capabilities: [
      {
        vi: 'Định dạng chữ đậm, nghiêng, danh sách, tiêu đề trực quan ngay trong Form.',
        en: 'Visual rich formatting (bold, italic, lists, headings) inside forms.',
      },
      {
        vi: 'Tích hợp bộ lọc làm sạch HTML (sanitizeRichHtml) chống chèn mã độc XSS trước khi hiển thị.',
        en: 'Built-in HTML sanitization (sanitizeRichHtml) to prevent XSS injection.',
      },
    ],
  },
}

/**
 * Returns tailored capabilities & real-world use case guidance for any of the 44 components.
 * Falls back cleanly to structured, plain-language guidance derived from the component metadata.
 */
export function getComponentEnhancement(entry: ComponentDocEntry): ComponentEnhancement {
  const custom = COMPONENT_ENHANCEMENTS[entry.slug]
  if (custom) return custom

  const caps: { vi: string; en: string }[] = []

  if (entry.rendererSupported) {
    caps.push({
      vi: 'Tự động render từ Schema JSON thông qua ComponentRenderer — dễ dàng thiết kế kéo-thả trên Studio mà không cần sửa code tay.',
      en: 'Renders directly from JSON schema via ComponentRenderer so screens can be configured visually in Studio.',
    })
  } else {
    caps.push({
      vi: 'Nhập trực tiếp từ @kietvpt/uiforge-core/runtime để kiểm soát linh hoạt state và sự kiện bằng React/TypeScript.',
      en: 'Import directly from @kietvpt/uiforge-core/runtime for direct React/TypeScript state and event control.',
    })
  }

  if (entry.category === 'form-inputs') {
    caps.push({
      vi: 'Hỗ trợ liên kết dữ liệu 2 chiều với Form, báo lỗi validation tại chỗ và tự đổi vị trí nhãn theo cấu hình giao diện.',
      en: 'Supports two-way form binding, inline validation feedback, and global label-position theming.',
    })
  } else if (entry.category === 'layout') {
    caps.push({
      vi: 'Tổ chức bố cục màn hình gọn gàng theo lưới 12 cột hoặc Flexbox, tự thích ứng kích thước màn hình.',
      en: 'Organizes screen structure cleanly using 12-column Grid or Flexbox layouts.',
    })
  } else if (entry.category === 'data-display') {
    caps.push({
      vi: 'Trình bày dữ liệu doanh nghiệp rõ ràng, kết nối linh hoạt với nguồn dữ liệu động của Backend Core.',
      en: 'Presents enterprise data clearly with direct support for dynamic Backend Core datasets.',
    })
  } else if (entry.category === 'navigation-overlay') {
    caps.push({
      vi: 'Hỗ trợ điều hướng đa nhiệm mượt mà (Tab / Popup / Drawer) mà không làm mất dữ liệu đang nhập dở.',
      en: 'Enables smooth multitasking navigation (Tabs / Popups / Drawers) without losing active form state.',
    })
  } else {
    caps.push({
      vi: 'Sẵn sàng cho các nghiệp vụ tài liệu, media, in ấn và kiểm duyệt an toàn đầu vào.',
      en: 'Built for enterprise media, document viewing, printing, and safe input handling.',
    })
  }

  caps.push({
    vi: 'Đồng bộ hoàn toàn với hệ thống Theme Light/Dark, mật độ hiển thị (Compact/Standard/Thoáng) và phân quyền 3 tầng.',
    en: 'Fully aligned with Light/Dark theming, density presets, and 3-tier RBAC permissions.',
  })

  return {
    whenToUse: entry.summary,
    capabilities: caps,
  }
}

