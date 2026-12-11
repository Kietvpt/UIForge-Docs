import { formInputComponents } from './components/formInputs'
import { layoutComponents } from './components/layout'
import { dataDisplayComponents } from './components/dataDisplay'
import { navigationComponents } from './components/navigation'
import { mediaComponents } from './components/media'
import type { ComponentCategory, ComponentDocEntry, GuideDocEntry } from './types'

export * from './types'

export const ALL_COMPONENTS: ComponentDocEntry[] = [
  ...formInputComponents,
  ...layoutComponents,
  ...dataDisplayComponents,
  ...navigationComponents,
  ...mediaComponents,
]

export const COMPONENTS_BY_CATEGORY: Record<ComponentCategory, ComponentDocEntry[]> = {
  'form-inputs': formInputComponents,
  layout: layoutComponents,
  'data-display': dataDisplayComponents,
  'navigation-overlay': navigationComponents,
  'media-utility': mediaComponents,
}

export function getComponentBySlug(slug: string): ComponentDocEntry | undefined {
  return ALL_COMPONENTS.find((c) => c.slug === slug)
}

export const GUIDE_PAGES: GuideDocEntry[] = [
  // 1. Tổng quan (3 trang)
  {
    slug: 'introduction',
    section: 'getting-started',
    title: { vi: 'UIForge là gì?', en: 'What is UIForge?' },
    summary: {
      vi: 'Bài toán UIForge Core hướng tới, giá trị mang lại cho doanh nghiệp & đội phát triển và phạm vi áp dụng thực tế.',
      en: 'What problems UIForge Core solves, the practical value it delivers to business teams, and where it fits best.',
    },
    keywords: ['giới thiệu', 'overview', 'value', 'giá trị', 'v2.0', 'erp'],
  },
  {
    slug: 'quick-start',
    section: 'getting-started',
    title: { vi: 'Tích hợp nhanh (Quick Start)', en: 'Quick Start' },
    summary: {
      vi: '3 bước gọn gàng để tích hợp UIForge.Core (.NET 8) và @kietvpt/uiforge-core/runtime + lazy studio vào ứng dụng của bạn.',
      en: '3 clean steps to wire UIForge.Core (.NET 8) and @kietvpt/uiforge-core/runtime + lazy studio into your host app.',
    },
    badge: 'v2.0',
    keywords: ['quick start', 'install', 'runtime', 'studio', 'Program.cs', 'css'],
  },
  {
    slug: 'architecture',
    section: 'getting-started',
    title: { vi: 'Kiến trúc & Giao diện động', en: 'Architecture & Dynamic UI' },
    summary: {
      vi: 'Cách tách nhẹ Runtime / Studio, mô hình màn hình theo Schema JSON, đổi Theme Light/Dark, White-Label và 4 kiểu bố cục Shell.',
      en: 'Runtime vs Studio separation, JSON schema screens, Light/Dark & White-Label theming, and 4 Shell layouts.',
    },
    keywords: ['architecture', 'runtime', 'studio', 'ComponentNode', 'theme', 'shell', 'white-label'],
  },

  // 2. Thành phần, Logic & Bảo mật (4 trang)
  {
    slug: 'components-overview',
    section: 'components-logic',
    title: { vi: 'Tổng quan 40+ Components & DataGrid', en: '40+ Components & DataGrid Overview' },
    summary: {
      vi: 'Bản đồ nhanh toàn bộ thư viện Components chia theo 5 nhóm chức năng, quy tắc ẩn/khóa động và năng lực DataGrid ERP.',
      en: 'Visual directory of all 40+ components across 5 functional groups, declarative rules, and ERP DataGrid capabilities.',
    },
    badge: '40+',
    keywords: ['components', 'catalog', 'grid', 'ForgeTable', 'showExp', 'disabledExp'],
  },
  {
    slug: 'business-logic',
    section: 'components-logic',
    title: { vi: 'Logic nghiệp vụ & Scripting', en: 'Business Logic & Scripting' },
    summary: {
      vi: 'Kết hợp viết logic trực tiếp trên Studio (Monaco IDE) và module *.bl.ts (BaseBL) theo 4 tầng ưu tiên rõ ràng.',
      en: 'Combine Studio inline scripts (Monaco IDE) with typed *.bl.ts modules (BaseBL) using a clear 4-tier priority chain.',
    },
    keywords: ['script', 'monaco', 'BaseBL', 'registerBL', 'eventRunner', '4-tier'],
  },
  {
    slug: 'core-engines-sdk',
    section: 'components-logic',
    title: { vi: 'Core Engines SDK (uiforge.*)', en: 'Core Engines SDK (uiforge.*)' },
    summary: {
      vi: 'Bảng tra cứu tập trung 11 nhóm hàm SDK dùng chung cho dữ liệu, điều hướng Tab/Popup, kiểm tra hợp lệ, xuất Excel/PDF và hộp thoại.',
      en: 'Consolidated reference for all 11 uiforge.* runtime namespaces: Data, Navigation, Validation, Realtime, Export, Reports & UI.',
    },
    badge: '11 SDK',
    keywords: ['uiforge.data', 'uiforge.nav', 'uiforge.ui', 'uiforge.api', 'sdk', 'odata', 'validation'],
  },
  {
    slug: 'security-rbac',
    section: 'components-logic',
    title: { vi: 'Phân quyền 3 tầng & Bảo mật', en: '3-Tier RBAC & Security' },
    summary: {
      vi: 'Kiểm soát quyền truy cập ở cấp Màn hình, Thành phần và Cột dữ liệu, Đa chi nhánh, Audit Trail và Phê duyệt đa cấp.',
      en: 'Screen, Component, and Column-level RBAC, Multi-Branch isolation, Audit Trail, Multi-Level Approvals, and enterprise safety.',
    },
    keywords: ['rbac', 'permission', 'security', 'audit', 'approval', 'multi-branch'],
  },

  // 3. Backend Core (2 trang)
  {
    slug: 'backend-setup',
    section: 'backend',
    title: { vi: 'Backend .NET 8 & Mở rộng Plugin', en: '.NET 8 Backend & Plugins' },
    summary: {
      vi: 'Cấu hình UIForge.Core (.NET 8), hỗ trợ PostgreSQL / SQL Server / SQLite và viết module nghiệp vụ riêng qua IUIForgePlugin.',
      en: 'Configure UIForge.Core (.NET 8) across PostgreSQL, SQL Server, and SQLite, and extend cleanly via IUIForgePlugin.',
    },
    badge: '.NET 8',
    keywords: ['AddUIForgeCore', 'IUIForgePlugin', 'AddUIForgePlugin', 'postgresql', 'sqlserver', 'sqlite'],
  },
  {
    slug: 'backend-data-api',
    section: 'backend',
    title: { vi: 'Dữ liệu, Bảng động & API', en: 'Data, Dynamic Entities & API' },
    summary: {
      vi: '24 bảng Core chuẩn, tính năng tạo bảng nghiệp vụ động ngay lúc chạy (Dynamic Entities), 16 nhóm REST API và SignalR.',
      en: '24 standard Core tables, runtime Dynamic Entities, 16 REST API controllers, and SignalR real-time hub.',
    },
    badge: '24 Tables',
    keywords: ['entities', 'dynamic entity', 'odata', 'api', 'controllers', 'signalr', 'UIForgeHub'],
  },

  // 4. Hỗ trợ AI (2 trang)
  {
    slug: 'mcp-gateway',
    section: 'ai',
    title: { vi: 'Kết nối AI (MCP Gateway)', en: 'AI Integration (MCP Gateway)' },
    summary: {
      vi: '21 công cụ chuẩn MCP giúp AI hỗ trợ đọc lược đồ, dựng màn hình, tạo bảng động với khóa phân quyền Scope và hoàn tác 1 chạm.',
      en: '21 MCP tools letting AI inspect schemas, build screens, and manage dynamic entities safely with scoped keys and 1-click rollback.',
    },
    badge: '21 Tools',
    keywords: ['mcp', 'ai', 'tools', 'scope', 'rollback', 'revisions'],
  },
  {
    slug: 'blueprint-system-map',
    section: 'ai',
    title: { vi: 'Blueprint & Bản đồ Hệ thống', en: 'Blueprint & System Map' },
    summary: {
      vi: 'Thiết kế sơ đồ dữ liệu & màn hình trước khi triển khai, duyệt qua cổng kiểm soát (Human Gates) và theo dõi trạng thái vận hành.',
      en: 'Design ERD and screen flows before building, approve via Human Gates, and track live operational status in the System Map.',
    },
    keywords: ['blueprint', 'erd', 'human gate', 'system map', 'digital twin', 'reconciliation'],
  },
]

export function getGuideBySlug(slug: string): GuideDocEntry | undefined {
  return GUIDE_PAGES.find((g) => g.slug === slug)
}
