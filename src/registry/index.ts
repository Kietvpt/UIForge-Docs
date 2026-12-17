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
    badge: 'v2.3.0',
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
    title: { vi: 'Backend .NET 8, Override & Sandbox', en: '.NET 8 Backend, Overrides & Sandbox' },
    summary: {
      vi: 'Cấu hình UIForge.Core (.NET 8), mở rộng qua IUIForgePlugin, Controller Override, IUIForgeEntityHook và Runtime Server-Side JS Sandbox (Jint 4) + AES-256-GCM Vault.',
      en: 'Configure UIForge.Core (.NET 8), extend cleanly via IUIForgePlugin, Controller Overrides, Entity Hooks, and Runtime Server-Side JS Sandbox (Jint 4) + AES-256-GCM Vault.',
    },
    badge: '.NET 8',
    keywords: ['AddUIForgeCore', 'IUIForgePlugin', 'UIForgeEntityControllerBase', 'IUIForgeEntityHook', 'Jint', 'CoreSecrets', 'ServerScripts'],
  },
  {
    slug: 'backend-data-api',
    section: 'backend',
    title: { vi: 'Dữ liệu, Bảng động & API', en: 'Data, Dynamic Entities & API' },
    summary: {
      vi: '28 bảng Core chuẩn (gồm ServerScripts, Secrets & WorkSessions), bảng nghiệp vụ động Runtime, 18 nhóm REST API và SignalR.',
      en: '28 standard Core tables (incl. ServerScripts, Secrets & WorkSessions), runtime Dynamic Entities, 18 REST API controllers, and SignalR hub.',
    },
    badge: '28 Tables',
    keywords: ['entities', 'dynamic entity', 'odata', 'api', 'controllers', 'signalr', 'UIForgeHub'],
  },

  // 4. Hỗ trợ AI (2 trang)
  {
    slug: 'mcp-gateway',
    section: 'ai',
    title: { vi: 'Kết nối AI (MCP Gateway)', en: 'AI Integration (MCP Gateway)' },
    summary: {
      vi: '30 công cụ chuẩn MCP với Zero-Trust Anti-Exfiltration, Draft vs Live Publish, Hoàn tác 4 lớp, Server Scripts và Bộ não Phiên làm việc bền vững.',
      en: '30 MCP tools with Zero-Trust Anti-Exfiltration, Draft vs Live Publish, 4-Layer Rollback, Server Scripts, and Persistent Session Brain.',
    },
    badge: '30 Tools',
    keywords: ['mcp', 'ai', 'tools', 'scope', 'rollback', 'revisions', 'session brain', 'zero-trust', 'draft', 'publish'],
  },
  {
    slug: 'blueprint-system-map',
    section: 'ai',
    title: { vi: 'Blueprint & Bản đồ Hệ thống', en: 'Blueprint & System Map' },
    summary: {
      vi: 'Thiết kế Diagram-First, Zero-Trust Hard Gates ép cứng tại Server, Unified Code Review Drawer, Quy trình 6 Agent SOP v3.0 và Digital Twin.',
      en: 'Diagram-First design, Server-Side Zero-Trust Hard Gates, Unified Code Review Drawer, 6-Agent SOP v3.0, and Live Digital Twin.',
    },
    badge: 'SOP v3.0',
    keywords: ['blueprint', 'erd', 'human gate', 'hard gates', 'system map', 'digital twin', 'reconciliation', 'code review drawer', 'agent pack'],
  },
]

export function getGuideBySlug(slug: string): GuideDocEntry | undefined {
  return GUIDE_PAGES.find((g) => g.slug === slug)
}
