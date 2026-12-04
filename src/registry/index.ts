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
  // Getting Started
  {
    slug: 'introduction',
    section: 'getting-started',
    title: { vi: 'Giới thiệu UIForge', en: 'Introduction to UIForge' },
    summary: {
      vi: 'Tổng quan nền tảng Enterprise Low-Code + AI-Native MCP Framework (v1.2.0) trung lập nghiệp vụ — 41 Components & 21 Core Tables.',
      en: 'Overview of the UIForge Domain-Agnostic Enterprise Low-Code + AI-Native MCP Framework (v1.2.0) — 41 Components & 21 Core Tables.',
    },
    keywords: ['overview', 'manifesto', 'architecture', 'low-code', 'v1.2.0', '41 components'],
  },
  {
    slug: 'installation',
    section: 'getting-started',
    title: { vi: 'Cài đặt & Quick Start', en: 'Installation & Quick Start' },
    summary: {
      vi: 'Cài đặt @kietvpt/uiforge-core v1.2.0, UIForge.Core (.NET 8 NuGet), chuẩn CSS Host App & Docker + Nginx /mcp.',
      en: 'Install @kietvpt/uiforge-core v1.2.0, UIForge.Core (.NET 8 NuGet), Host CSS cascade rules, and Docker + Nginx /mcp.',
    },
    badge: 'v1.2.0',
    keywords: ['install', 'npmrc', 'nuget', 'docker', 'github packages', '1.2.0', 'css', 'nginx'],
  },
  {
    slug: 'theme-multishell',
    section: 'getting-started',
    title: { vi: 'Theme Engine & 4 Shell Layouts', en: 'Theme Engine & 4 Shell Layouts' },
    summary: {
      vi: 'Tùy biến giao diện động 0ms: Light/Dark, 4 kiểu điều hướng, White-Label, Mật độ, Bo góc & Vị trí nhãn Form.',
      en: '0ms Dynamic Theme Engine: Light/Dark, 4 Shell Layouts, White-Label, Density, Radius & Form Label Position.',
    },
    keywords: ['theme', 'useThemeEngine', 'setDefaultTheme', 'top-nav', 'dual-rail', 'mix-header', 'white-label', 'label position'],
  },
  {
    slug: 'architecture',
    section: 'getting-started',
    title: { vi: 'Kiến trúc & ComponentNode Schema', en: 'Architecture & ComponentNode Schema' },
    summary: {
      vi: 'Cấu trúc cây JSON ComponentNode, 41/41 MCP Component Types, Declarative Rules (showExp/disabledExp), ComponentRenderer và PermissionGuard.',
      en: 'ComponentNode JSON tree, 41/41 MCP Component Types, Declarative Rules (showExp/disabledExp), ComponentRenderer, and PermissionGuard.',
    },
    keywords: ['schema', 'ComponentNode', 'ComponentRenderer', 'PermissionGuard', 'BaseBL', '41 components', 'showExp', 'disabledExp'],
  },
  // Core Engines & Scripting
  {
    slug: 'inline-scripting',
    section: 'engines',
    title: { vi: 'Inline UI Scripting (4 Tầng) & Monaco IDE', en: '4-Tier Inline Scripting & Monaco IDE' },
    summary: {
      vi: 'Viết mã JS/async trực tiếp trên Studio với VS Code Monaco IDE (Lazy CDN + .d.ts IntelliSense), 4 tầng ưu tiên & lưu qua MCP.',
      en: 'Author inline JS/async logic directly in Studio via VS Code Monaco IDE (Lazy CDN + .d.ts IntelliSense), 4-tier precedence & MCP persistence.',
    },
    badge: 'v1.2.0',
    keywords: ['inline script', 'monaco', 'scriptContent', 'ScriptCodeEditor', '4-tier', 'Grid Policy', 'LRU cache', 'showExp', 'addMenuItems'],
  },
  {
    slug: 'core-engines-sdk',
    section: 'engines',
    title: { vi: '11 Nhóm Core Engines Runtime SDK (uiforge.*)', en: '11 Core Engines Runtime SDK (uiforge.*)' },
    summary: {
      vi: 'Tài liệu đầy đủ 11 namespace uiforge.data, nav, permission, validate, cascade, realtime, export, report, theme, ui, api & ctx.',
      en: 'Complete reference for all 11 uiforge.* runtime SDK namespaces and ctx fields synced across Monaco IDE and MCP.',
    },
    badge: '11 SDK',
    keywords: ['uiforge.data', 'uiforge.nav', 'uiforge.api', 'uiforge.ui', 'coreEngineCatalog', 'SDK', 'IntelliSense'],
  },
  {
    slug: 'data-engine',
    section: 'engines',
    title: { vi: 'Data Engine & Dynamic OData Binding', en: 'Data Engine & Dynamic OData Binding' },
    summary: {
      vi: 'Two-Way Binding, tháp ưu tiên Dynamic Entity / MasterData / Static Options, OData $filter, Auto-Populate & Dirty Tracking.',
      en: 'Two-Way Binding, Dynamic Entity / MasterData / Static Options hierarchy, OData $filter, Auto-Populate & Dirty Tracking.',
    },
    keywords: ['useDataEngine', 'odata', 'populate', 'dirty', 'saveRecord', 'MasterData', 'dropdownColumns', 'static options'],
  },
  {
    slug: 'event-runner-bl',
    section: 'engines',
    title: { vi: 'Event Runner, BL Registry & BaseBL', en: 'Event Runner, BL Registry & BaseBL' },
    summary: {
      vi: 'Phối hợp Inline UI Scripts (Tầng 1a/1b/2) với module *.bl.ts (BaseBL Tầng 3) và vòng đời onInit/beforeSave/onSave.',
      en: 'Coordinate Inline UI Scripts (Tiers 1a/1b/2) with *.bl.ts modules (BaseBL Tier 3) and lifecycle hooks.',
    },
    keywords: ['registerBL', 'BaseBL', 'defineBL', 'triggerComponentEvent', 'blRegistry'],
  },
  {
    slug: 'validation-cascading',
    section: 'engines',
    title: { vi: 'Validation & Cascading Engine', en: 'Validation & Cascading Engine' },
    summary: {
      vi: 'Kiểm tra toàn vẹn form (ISO 6346, DateSequence, DD/MM/YYYY, Pattern) và Dropdown phụ thuộc (Cascading).',
      en: 'Form validation (ISO 6346, DateSequence, DD/MM/YYYY, Pattern) and dependent Cascading Dropdowns.',
    },
    keywords: ['validateForm', 'ISO6346', 'cascadingRegistry', 'dateSequence', 'parseDDMMYYYY'],
  },
  {
    slug: 'permission-rbac',
    section: 'engines',
    title: { vi: 'Permission Engine (Multi-tier RBAC)', en: 'Permission Engine (Multi-tier RBAC)' },
    summary: {
      vi: 'Phân quyền 3 tầng (Feature → Component → Column), Role Simulation và Partial Edit Mode.',
      en: '3-tier RBAC (Feature → Component → Column), Role Simulation, and Partial Edit Mode.',
    },
    keywords: ['usePermissionEngine', 'PermissionGuard', 'RBAC', 'Partial Edit'],
  },
  {
    slug: 'navigation-realtime-resilience',
    section: 'engines',
    title: { vi: 'Navigation, Realtime, Export & Resilience', en: 'Navigation, Realtime, Export & Resilience' },
    summary: {
      vi: 'Multi-Tab/Popup, SignalR Record Locking, xuất Excel/PDF/DOCX, Offline 502 Queue và Hotkeys.',
      en: 'Multi-Tab/Popup navigation, SignalR locking, Excel/PDF/DOCX export, Offline 502 Queue, and Hotkeys.',
    },
    keywords: ['useNavigationEngine', 'useRealtimeEngine', 'exportGridToExcel', 'printGridReport', 'resilienceClient', 'useGlobalHotkeys'],
  },
  // AI & MCP Gateway
  {
    slug: 'mcp-gateway',
    section: 'mcp',
    title: { vi: 'MCP Gateway (POST /mcp) & 11 AI Tools', en: 'MCP Gateway (POST /mcp) & 11 AI Tools' },
    summary: {
      vi: 'Cổng Model Context Protocol 2025-03-26 tích hợp sẵn: Scoped API Keys, 11 Tools rèn màn hình, Rollback & SignalR Live Push.',
      en: 'Built-in MCP 2025-03-26 Streamable HTTP Server: Scoped API Keys, 11 forging tools, Revision Rollback & SignalR Live Push.',
    },
    badge: 'MCP 2025',
    keywords: ['mcp', 'McpGatewayController', 'uiforge_upsert_page', 'uiforge_patch_components', 'Ornn', 'Aevum', 'Claude', 'Cursor', 'JSON-RPC'],
  },
  {
    slug: 'mcp-living-handbook',
    section: 'mcp',
    title: { vi: 'Living Handbook, Delta Auto-Sync & Drift Guard', en: 'Living Handbook, Delta Auto-Sync & Drift Guard' },
    summary: {
      vi: '7 MCP Resources, mã băm SHA-256 catalogHash tiết kiệm >90% token, rào chắn Cross-Stack Drift Guard & xuất gói Agent.',
      en: '7 MCP Resources, deterministic SHA-256 catalogHash (>90% token savings), Cross-Stack Drift Guard & Agent Pack export.',
    },
    badge: 'NEW',
    keywords: ['uiforge_get_core_handbook', 'catalogHash', 'Delta Auto-Sync', 'Living Handbook', 'Drift Guard', 'export-agent-pack', '41 components'],
  },
  // Backend Core
  {
    slug: 'backend-setup',
    section: 'backend',
    title: { vi: 'Backend UIForge.Core (.NET 8) Setup', en: 'Backend UIForge.Core (.NET 8) Setup' },
    summary: {
      vi: 'Cấu hình Program.cs v1.2.0, Auto-Schema Multi-DB 21 bảng (PostgreSQL/SQL Server/SQLite), Multi-Branch, JWT & MCP Gateway.',
      en: 'Program.cs v1.2.0 wiring, 21-table Auto-Schema Multi-DB (PostgreSQL/SQL Server/SQLite), Multi-Branch, JWT & MCP Gateway.',
    },
    badge: '.NET 8',
    keywords: ['AddUIForgeCore', 'UseUIForgeAutoSchemaAsync', 'UIForgeDbContext', 'Multi-Branch'],
  },
  {
    slug: 'backend-entities',
    section: 'backend',
    title: { vi: 'BaseEntity & 21 Core Entities', en: 'BaseEntity & 21 Core Entities' },
    summary: {
      vi: 'Quy chuẩn BaseEntity (Soft Delete, Audit Trail) và sơ đồ 21 bảng lõi (gồm CoreSequences, Approvals, Comments, Dictionary, Webhooks, RecordShares).',
      en: 'BaseEntity conventions (Soft Delete, Audit Trail) and all 21 core DbSet tables including CoreSequences, Approvals, Comments, Dictionary, Webhooks & RecordShares.',
    },
    keywords: ['BaseEntity', 'UIForgeDbContext', 'AuditLog', 'FeaturePolicy', 'ComponentPolicy', 'McpApiKey', 'PageRevision', 'CoreSequence', 'ApprovalConfig', 'CoreWebhook'],
  },
  {
    slug: 'backend-api',
    section: 'backend',
    title: { vi: 'REST & MCP API Reference (18 Controllers)', en: 'REST & MCP API Reference (18 Controllers)' },
    summary: {
      vi: 'Toàn bộ 18 Controller: OData CRUD, Bulk/Aggregate/Import, AutoCode, Approval, Comments, Shares, i18n, Webhooks, GitOps Bundle & MCP.',
      en: 'All 18 Controllers: OData CRUD, Bulk/Aggregate/Import, AutoCode, Approval, Comments, Shares, i18n, Webhooks, GitOps Bundle & MCP.',
    },
    keywords: ['DynamicMetadataController', 'PagesController', 'McpGatewayController', 'SequencesController', 'ApprovalsController', 'WebhooksController', 'FilesController', 'ReportsController'],
  },
  {
    slug: 'backend-realtime-security',
    section: 'backend',
    title: { vi: 'SignalR Hub, Services & Bảo mật Fail-Closed', en: 'SignalR Hub, Services & Fail-Closed Security' },
    summary: {
      vi: 'UIForgeHub (/hubs/uiforge + PageForgedByAI), [RequireEntityPermission], McpAuthService và các dịch vụ Zero-Dependency.',
      en: 'UIForgeHub (/hubs/uiforge + PageForgedByAI), [RequireEntityPermission], McpAuthService, and Zero-Dependency services.',
    },
    keywords: ['UIForgeHub', 'SignalR', 'PageForgedByAI', 'RequireEntityPermission', 'McpAuthService', 'ExcelExportService', 'PdfReportService'],
  },
  // Maintaining
  {
    slug: 'extending-docs',
    section: 'maintaining',
    title: { vi: 'Hướng dẫn Bổ sung, Sync Core & Bảo trì', en: 'Extending, Core Sync & Maintaining Docs' },
    summary: {
      vi: 'Quy trình cập nhật Component, đồng bộ CORE_ENGINE_API_CATALOG ↔ McpCoreHandbook và nâng cấp @kietvpt/uiforge-core.',
      en: 'Workflow for adding components, syncing CORE_ENGINE_API_CATALOG ↔ McpCoreHandbook, and upgrading @kietvpt/uiforge-core.',
    },
    keywords: ['contributing', 'registry', 'mdx', 'upgrade', 'CORE_ENGINE_API_CATALOG', 'Drift Guard'],
  },
]

export function getGuideBySlug(slug: string): GuideDocEntry | undefined {
  return GUIDE_PAGES.find((g) => g.slug === slug)
}
