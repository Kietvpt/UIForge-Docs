export type Locale = 'vi' | 'en'

export interface BilingualText {
  vi: string
  en: string
}

export const translations = {
  vi: {
    brandSubtitle: 'Nền tảng lõi phát triển ứng dụng quản trị doanh nghiệp',
    searchPlaceholder: 'Tìm component, chức năng, SDK, API...',
    searchNoResults: 'Không tìm thấy kết quả phù hợp.',
    searchHint: 'Nhấn Enter để mở • Esc để đóng',
    nav: {
      home: 'Trang chủ',
      docs: 'Tổng quan',
      components: 'Components',
      logic: 'Logic & SDK',
      backend: 'Backend',
      ai: 'Hỗ trợ AI',
    },
    sidebar: {
      gettingStarted: 'Tổng quan',
      componentsOverview: 'Thư viện Components',
      formInputs: 'Form & Nhập liệu (20)',
      layout: 'Bố cục & Khung chứa (4)',
      dataDisplay: 'Bảng dữ liệu & Cộng tác (10)',
      navigationOverlay: 'Điều hướng & Hộp thoại (7)',
      mediaUtility: 'Media & Tiện ích (3)',
      componentsLogic: 'Thành phần, Logic & Bảo mật',
      backendCore: 'Backend .NET 8 & Dữ liệu',
      aiWorkflow: 'Hợp tác cùng AI',
    },
    toc: {
      onThisPage: 'Trên trang này',
    },
    componentDoc: {
      livePlayground: 'Dùng thử trực tiếp (Live Playground)',
      preview: 'Xem trực tiếp',
      jsonSchema: 'Cấu hình JSON',
      reactCode: 'Mã React / TSX',
      controls: 'Tùy chỉnh thuộc tính',
      reset: 'Khôi phục mặc định',
      propsTitle: 'Bảng thuộc tính chi tiết (Props & Schema)',
      propName: 'Thuộc tính',
      propType: 'Kiểu dữ liệu',
      propDefault: 'Mặc định',
      propDesc: 'Mô tả',
      eventsTitle: 'Sự kiện hỗ trợ (Events)',
      notesTitle: 'Lưu ý khi sử dụng',
      rendererSupport: 'Hỗ trợ kéo-thả & Schema JSON',
      directImportOnly: 'Sử dụng qua Import trực tiếp',
      componentType: 'ComponentType',
      category: 'Nhóm',
      copy: 'Sao chép',
      copied: 'Đã chép!',
      interactiveHint:
        'Chuyển các kịch bản mẫu hoặc chỉnh thuộc tính bên phải để xem thành phần thật phản hồi ngay lập tức.',
    },
    home: {
      badge: 'UIForge Core v2.2.1',
      titleLine1: 'Tập trung vào nghiệp vụ của bạn.',
      titleLine2: 'Phần nền tảng lõi để UIForge lo.',
      subtitle:
        'UIForge Core cung cấp sẵn bộ giao diện quản trị, dữ liệu động, phân quyền chi tiết và công cụ thiết kế trực quan — giúp đội phát triển xây dựng phần mềm doanh nghiệp nhanh hơn, gọn gàng hơn và vẫn làm chủ hoàn toàn mã nguồn nghiệp vụ của mình.',
      ctaStart: 'Tìm hiểu UIForge Core',
      ctaComponents: 'Xem bộ Components trực tiếp',
      liveShowcaseTitle: 'Trải nghiệm trực tiếp thành phần thật',
      liveShowcaseDesc:
        'Biểu mẫu bên dưới chạy trực tiếp từ @kietvpt/uiforge-core/runtime. Hãy thử gõ, chọn nhà cung cấp nhiều cột, hoặc đổi mật độ hiển thị ngay tại đây.',
      pillarsTitle: 'UIForge Core mang lại giá trị gì?',
      pillar1Title: 'Rút ngắn thời gian làm giao diện quản trị',
      pillar1Desc:
        'Bộ 40+ thành phần dựng sẵn cho form phức tạp, bảng dữ liệu sửa trực tiếp như Excel, lọc nâng cao, biểu đồ, mã vạch và luồng trao đổi — không phải xây lại từ đầu cho mỗi dự án.',
      pillar2Title: 'Tách gọn Runtime nhẹ & Studio trực quan',
      pillar2Desc:
        'Người dùng hàng ngày chỉ tải phần Runtime nhẹ, nhanh. Khi cần chỉnh sửa bố cục, thêm trường hay tùy biến giao diện, đội ngũ mở Studio trực quan ngay trên hệ thống.',
      pillar3Title: 'Sẵn sàng vận hành doanh nghiệp thực tế',
      pillar3Desc:
        'Tích hợp sẵn phân quyền 3 tầng (màn hình → trường → cột), đa chi nhánh, kiểm toán, phê duyệt đa cấp, mở rộng Backend bằng Controller Override / Hook / Runtime JS Sandbox (Jint 4) + Kho bí mật AES-256-GCM.',
      pillar4Title: 'Làm việc cùng AI có kiểm soát & an toàn',
      pillar4Desc:
        '30 công cụ MCP với Zero-Trust Hard Gates tại Server, tách Draft vs Live, Unified Code Review Drawer, Bộ não Phiên làm việc bền vững (Zero-Amnesia) và hoàn tác 4 lớp chỉ bằng 1 chạm.',
    },
  },
  en: {
    brandSubtitle: 'Core foundation for building enterprise business applications',
    searchPlaceholder: 'Search components, guides, SDK, API...',
    searchNoResults: 'No matching results found.',
    searchHint: 'Press Enter to open • Esc to close',
    nav: {
      home: 'Home',
      docs: 'Overview',
      components: 'Components',
      logic: 'Logic & SDK',
      backend: 'Backend',
      ai: 'AI Workflow',
    },
    sidebar: {
      gettingStarted: 'Overview',
      componentsOverview: 'Components Library',
      formInputs: 'Forms & Inputs (20)',
      layout: 'Layout & Containers (4)',
      dataDisplay: 'Data & Collaboration (10)',
      navigationOverlay: 'Navigation & Overlays (7)',
      mediaUtility: 'Media & Utilities (3)',
      componentsLogic: 'Components, Logic & Security',
      backendCore: '.NET 8 Backend & Data',
      aiWorkflow: 'Working with AI',
    },
    toc: {
      onThisPage: 'On this page',
    },
    componentDoc: {
      livePlayground: 'Live Interactive Playground',
      preview: 'Live Preview',
      jsonSchema: 'JSON Schema',
      reactCode: 'React / TSX Code',
      controls: 'Interactive Controls',
      reset: 'Reset Defaults',
      propsTitle: 'Properties Reference (Props & Schema)',
      propName: 'Property',
      propType: 'Type',
      propDefault: 'Default',
      propDesc: 'Description',
      eventsTitle: 'Supported Events',
      notesTitle: 'Usage Notes',
      rendererSupport: 'Schema & Visual Studio Ready',
      directImportOnly: 'Direct Import Component',
      componentType: 'ComponentType',
      category: 'Category',
      copy: 'Copy',
      copied: 'Copied!',
      interactiveHint:
        'Switch scenarios or adjust properties on the right to see the real component respond immediately.',
    },
    home: {
      badge: 'UIForge Core v2.2.1',
      titleLine1: 'Focus on your business logic.',
      titleLine2: 'Let UIForge handle the foundation.',
      subtitle:
        'UIForge Core delivers ready-to-use business UI components, dynamic data capabilities, granular permissions, and a visual studio — helping teams ship business software faster while keeping full ownership of their domain logic.',
      ctaStart: 'Learn What UIForge Solves',
      ctaComponents: 'Try Live Components',
      liveShowcaseTitle: 'Try real components live',
      liveShowcaseDesc:
        'The form below runs live on @kietvpt/uiforge-core/runtime. Edit fields, test multi-column lookup, or switch density and label placement right here.',
      pillarsTitle: 'What value does UIForge Core deliver?',
      pillar1Title: 'Ship complex business screens faster',
      pillar1Desc:
        '40+ ready-made components for multi-column forms, Excel-like inline editable grids, advanced filtering, charts, barcodes, and record collaboration — stop rebuilding boilerplate every project.',
      pillar2Title: 'Lightweight Runtime separated from Studio',
      pillar2Desc:
        'End users load only the slim Runtime package for fast daily work. Visual Studio loads on demand only when admins or developers customize screens.',
      pillar3Title: 'Enterprise governance built in',
      pillar3Desc:
        '3-tier permissions (screen → component → column), multi-branch isolation, UTF-8 audit trail, multi-level approvals, plus clean Backend Controller Overrides, Entity Hooks, and Runtime JS Sandbox (Jint 4) with AES-256-GCM Secrets Vault.',
      pillar4Title: 'Safe, controlled human + AI collaboration',
      pillar4Desc:
        '30 MCP tools with Server-Side Zero-Trust Hard Gates, Draft vs Live isolation, Unified Code Review Drawer, Persistent Session Brain (Zero-Amnesia resume), and 1-click 4-layer rollback.',
    },
  },
} as const
