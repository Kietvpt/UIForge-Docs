import type { ReactNode } from 'react'
import type { Locale } from '@/i18n/translations'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { Callout } from '@/components/docs/Callout'

export function renderFrontendGuide(slug: string, locale: Locale): ReactNode | null {
  const isVi = locale === 'vi'

  switch (slug) {
    case 'introduction':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge (v1.2.0) là Enterprise Low-Code & AI-Native UI Framework trung lập nghiệp vụ (100% Domain-Agnostic). Nền tảng giúp cả kỹ sư con người lẫn AI Agent (qua cổng MCP 2025-03-26 tích hợp sẵn) xây dựng phần mềm ERP, Kho bãi, Logistics, Kế toán, CRM với tốc độ vượt bậc mà vẫn giữ được kiến trúc sạch và bền vững.'
              : 'UIForge (v1.2.0) is a 100% Domain-Agnostic Enterprise Low-Code & AI-Native Framework. It empowers both human engineers and AI Agents (via the native MCP 2025-03-26 Gateway) to build ERP, Warehouse, Logistics, Finance, and CRM software at extraordinary velocity without sacrificing architectural rigor.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? 'Hệ sinh thái 3 Kho mã nguồn (3-Repo Architecture)' : '3-Repository Ecosystem'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Repository / Package</th>
                  <th className="px-4 py-3">{isVi ? 'Vai trò (v1.2.0)' : 'Role (v1.2.0)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">@kietvpt/uiforge-core & UIForge.Core</td>
                  <td className="px-4 py-3">
                    {isVi
                      ? 'Lõi Framework v1.2.0: 41/41 MCP Components, Declarative AST Rules (showExp/disabledExp/formatRow), VS Code Monaco Web IDE, 4-Tier Inline Scripting, 11 Core Engines SDK, 18 .NET 8 Controllers, 21 Auto-Schema Core Tables & Built-in MCP Living Handbook.'
                      : 'Core Framework v1.2.0: 41/41 MCP Components, Declarative AST Rules (showExp/disabledExp/formatRow), VS Code Monaco Web IDE, 4-Tier Inline Scripting, 11 Core Engine SDKs, 18 .NET 8 Controllers, 21 Auto-Schema Core Tables & Built-in MCP Living Handbook.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">UIForge-App-Template</td>
                  <td className="px-4 py-3">
                    {isVi
                      ? 'Dự án mẫu sẵn sàng Production cài đặt UIForge Core v1.2.0 kèm Docker Compose, Nginx /mcp reverse proxy & Caddy HTTPS.'
                      : 'Production-ready starter host app consuming UIForge Core v1.2.0 with Docker Compose, Nginx /mcp proxy & Caddy HTTPS.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">UIForge-Docs</td>
                  <td className="px-4 py-3">
                    {isVi
                      ? 'Cổng tài liệu chính thức song ngữ VI/EN & Live Interactive Playground (44 components) chạy trực tiếp trên @kietvpt/uiforge-core v1.2.0.'
                      : 'Official bilingual VI/EN documentation portal & Live Interactive Playground (44 components) powered directly by @kietvpt/uiforge-core v1.2.0.'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <Callout type="info" title={isVi ? 'Nguyên tắc Tách biệt Tuyệt đối (Domain-Agnostic + 4-Tier Scripting)' : 'Strict Domain-Agnostic Separation + 4-Tier Scripting'}>
            {isVi
              ? 'Lõi Core chứa 0% logic nghiệp vụ đặc thù ngành. Nghiệp vụ có thể được viết sống ngay trong Studio (Grid Column Script > Component Script > Feature Script qua Monaco IDE) hoặc tách thành module *.bl.ts (BaseBL) trong ứng dụng Host.'
              : 'Core contains 0% domain business logic. Business rules run either live via 4-Tier Inline UI Scripts in Studio (Monaco IDE) or inside host *.bl.ts (BaseBL) modules.'}
          </Callout>
        </div>
      )

    case 'installation':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Cài đặt Frontend (@kietvpt/uiforge-core v1.2.0)' : '1. Frontend Installation (@kietvpt/uiforge-core v1.2.0)'}
          </h2>
          <p>
            {isVi
              ? 'Cấu hình file .npmrc trỏ về GitHub Packages (dùng biến môi trường GITHUB_TOKEN — không commit token vào Git) hoặc cài đặt trực tiếp từ gói offline packages/uiforge-core-1.2.0.tgz:'
              : 'Point @kietvpt to GitHub Packages in .npmrc (using GITHUB_TOKEN env var — never commit raw tokens), or install from an offline packages/uiforge-core-1.2.0.tgz tarball:'}
          </p>
          <CodeBlock
            language="ini"
            title=".npmrc"
            code={`@kietvpt:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}`}
          />
          <CodeBlock
            language="bash"
            title="Install Package & Peer Dependencies (v1.2.0)"
            code={`npm install @kietvpt/uiforge-core@1.2.0 react react-dom zustand axios zod lucide-react @tanstack/react-query @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`}
          />

          <Callout type="warning" title={isVi ? 'Quy chuẩn CSS Cascade cho Host App (Tailwind v4 — v1.2.0)' : 'Host App CSS Cascade Rule (Tailwind v4 — v1.2.0)'}>
            {isVi
              ? 'Trong src/main.tsx, luôn import ./index.css TRƯỚC App (nơi import @kietvpt/uiforge-core/style.css), và KHÔNG dùng @source trỏ vào file dist-lib JS đã mã hóa. Core trang bị sẵn lớp unlayered .uf-modal-grid-* bảo vệ tuyệt đối bố cục 5 Studio Modals trên mọi môi trường Production.'
              : 'In src/main.tsx, always import ./index.css BEFORE App (which imports @kietvpt/uiforge-core/style.css), and do NOT @source the obfuscated dist-lib bundle. Core also ships unlayered .uf-modal-grid-* classes shielding all 5 Studio Modals in production.'}
          </Callout>

          <CodeBlock
            language="tsx"
            title="src/main.tsx & src/App.tsx"
            code={`// src/main.tsx
import './index.css' // Import Host CSS TRƯỚC Core CSS
import App from './App'

// src/App.tsx
import { useEffect } from 'react'
import { UIForgeApp, setApiBaseUrl } from '@kietvpt/uiforge-core'
import '@kietvpt/uiforge-core/style.css'
import './logic' // Đăng ký các module *.bl.ts

export function App() {
  useEffect(() => {
    setApiBaseUrl(import.meta.env.VITE_API_URL || 'http://localhost:5048')
  }, [])

  return <UIForgeApp />
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Cài đặt Backend (UIForge.Core v1.2.0 — .NET 8 NuGet)' : '2. Backend Installation (UIForge.Core v1.2.0 — .NET 8 NuGet)'}
          </h2>
          <CodeBlock
            language="bash"
            title="Add NuGet Source & Package (v1.2.0)"
            code={`dotnet nuget add source "https://nuget.pkg.github.com/Kietvpt/index.json" --name github --username Kietvpt --password "$GITHUB_TOKEN"
dotnet add package UIForge.Core --version 1.2.0`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Triển khai Docker Compose + Nginx /mcp' : '3. Docker Compose Quick Start + Nginx /mcp'}
          </h2>
          <CodeBlock
            language="bash"
            title="PostgreSQL (mặc định) hoặc SQL Server"
            code={`cp .env.example .env
# PostgreSQL (~150MB RAM) — đã mở sẵn /api/, /mcp và /hubs/
docker compose up -d --build
# Hoặc SQL Server 2022
docker compose --profile sqlserver up -d --build`}
          />
        </div>
      )

    case 'theme-multishell':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge Core tích hợp sẵn Dynamic Theme Engine (useThemeEngine) và 4 kiểu bố cục điều hướng (Multi-Shell Layout) chuyển đổi tức thì 0ms qua CSS Variables (--uf-*), đồng bộ vào localStorage, Backend (/api/core/user-settings) và hỗ trợ cấu hình sống qua MCP tool uiforge_configure_theme.'
              : 'UIForge Core ships with a 0ms CSS-Variable Dynamic Theme Engine (useThemeEngine) and 4 switchable Multi-Shell Layouts, persisted to localStorage, synced with /api/core/user-settings, and live-configurable via MCP tool uiforge_configure_theme.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. 4 Kiểu Bố Cục Điều Hướng (shellLayout)' : '1. Four Multi-Shell Navigation Layouts'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">shellLayout</th>
                  <th className="px-4 py-3">{isVi ? 'Mô tả & Ứng dụng phù hợp' : 'Description & Best Fit'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">sidebar-left</td>
                  <td className="px-4 py-3">{isVi ? 'Sidebar cây phân tầng bên trái (chuẩn ERP truyền thống, hỗ trợ kéo thả nhóm).' : 'Classic left hierarchical sidebar tree with drag-and-drop grouping.'}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">top-nav</td>
                  <td className="px-4 py-3">{isVi ? 'Đưa toàn bộ menu lên thanh ngang TopNav kèm dropdown Portal — tối ưu 100% chiều ngang cho DataGrid nhiều cột.' : 'Horizontal top menu with Portal dropdowns — 100% canvas width for wide DataGrids.'}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">dual-rail</td>
                  <td className="px-4 py-3">{isVi ? 'Thanh icon phân hệ 56px cố định bên trái + Submenu tự động lọc theo Module đang chọn.' : 'Fixed 56px icon rail + contextual submenu scoped to the active module.'}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">mix-header</td>
                  <td className="px-4 py-3">{isVi ? 'Chọn phân hệ lớn ở Header trên + danh sách màn hình con nằm ở Sidebar trái.' : 'Top-bar module switcher combined with a scoped left submenu.'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Cấu hình White-Label & Đồng bộ Monaco IDE Light/Dark' : '2. White-Label Branding & Monaco IDE Theme Sync'}
          </h2>
          <CodeBlock
            language="tsx"
            title="src/main.tsx (Host App)"
            code={`import { setDefaultTheme } from '@kietvpt/uiforge-core'

setDefaultTheme({
  mode: 'light',                // 'light' | 'dark' (tự đồng bộ Monaco IDE vs / vs-dark!)
  shellLayout: 'sidebar-left',  // 'sidebar-left' | 'top-nav' | 'dual-rail' | 'mix-header'
  sidebarTheme: 'dark',         // 'dark' | 'light' | 'tinted'
  primaryColor: '#1e40af',      // Màu thương hiệu khách hàng (Cobalt ERP)
  density: 'standard',          // 'compact' | 'standard' | 'comfortable'
  radius: 'modern',             // 'sharp' | 'modern' | 'soft'
  surfaceStyle: 'bordered',     // 'bordered' | 'elevated'
  formLabelPosition: 'top',     // 'default' | 'left' | 'top' | 'bottom'
  branding: {
    appName: 'Acme Logistics ERP',
    appSubtitle: 'Supply Chain Operations',
    logoMark: 'AL',
  },
})`}
          />
        </div>
      )

    case 'architecture':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Mọi màn hình trong UIForge được mô tả bằng cây JSON chuẩn hóa (FeaturePage → ComponentNode[]). ComponentRenderer duyệt cây, tự động bọc mỗi node trong PermissionGuard, áp dụng lưới 12 cột/Flexbox và nạp trực tiếp Inline UI Scripts theo 4 tầng ưu tiên.'
              : 'Every UIForge screen is a declarative JSON tree (FeaturePage → ComponentNode[]). ComponentRenderer traverses the tree, applies PermissionGuard & 12-column Grid/Flex layouts, and resolves 4-Tier Inline UI Scripts.'}
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">ComponentNode Schema (v1.2.0)</h2>
          <CodeBlock
            language="ts"
            title="ComponentNode Interface"
            code={`interface ComponentNode {
  id: string
  type: ComponentType // 41 MCP valid types:
                      // Layout (4): Section, Container, FormContainer, Divider
                      // Inputs (19): TextBox, Number, DatePicker, TimePicker, MonthPicker, DateRange,
                      //   Select, MultiSelect, Autocomplete, RecordSelector, SearchEntry, AdvancedFilter,
                      //   Textarea, RichTextEditor, Password, Checkbox, Rating, CodeEditor, Link
                      // Data & Collab (10): Table, AdvancedGrid, FileUploadGrid, Chart, TreeView,
                      //   Label, Barcode, StatusBadge, AuditTimeline, CommentThread
                      // Navigation & Media (8): Tabs, TabStack, Modal, Drawer, Button,
                      //   NotificationCenter, ImageUploader, PdfViewer
  parentId: string | null
  pageId: string
  order: number
  props: ComponentProps // gồm showExp, disabledExp, scriptContent, dropdownColumns, options, dataSource, colSpan...
  style: ComponentStyle
  events: ComponentEvent[]
  children?: ComponentNode[]
  dataBinding?: DataBindingConfig
  validation?: ValidationConfig // hỗ trợ rule.condition (Zero-Eval AST Expression)
  permissions?: ComponentPermissionConfig
}`}
          />
          <Callout type="info" title={isVi ? '41 MCP Component Types & 44 Live Docs Entries (v1.2.0)' : '41 MCP Component Types & 44 Live Docs Entries (v1.2.0)'}>
            {isVi
              ? 'Toàn bộ 41/41 ComponentType hợp lệ đều được mô tả đầy đủ trong McpComponentCatalog (uiforge://catalog/components) kèm cờ supportsDataBinding & supportsScript. Ngoài ra @kietvpt/uiforge-core còn export thêm các primitive chuyên dụng (EnterpriseSelect, EnterpriseDatePicker, ForgeSearchModal, ScriptCodeEditor, ForgeConfirmDialog, ForgeSpinner) cho nhu cầu lập trình trực tiếp.'
              : 'All 41/41 valid ComponentTypes are documented in McpComponentCatalog (uiforge://catalog/components) with supportsDataBinding & supportsScript flags, alongside specialized direct-import primitives (EnterpriseSelect, EnterpriseDatePicker, ForgeSearchModal, ScriptCodeEditor, ForgeConfirmDialog, ForgeSpinner).'}
          </Callout>
        </div>
      )

    case 'inline-scripting':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge Core cho phép kết hợp Luật khai báo không cần eval (Declarative Zero-Eval AST Rules: showExp, disabledExp, formatRow, formatCell, rule.condition) với Inline UI Scripting JavaScript / async-await 4 tầng trên VS Code Monaco Web IDE — KHÔNG cần build lại hay deploy lại Frontend!'
              : 'UIForge Core combines Zero-Eval Declarative AST Rules (showExp, disabledExp, formatRow, formatCell, rule.condition) with 4-Tier Inline JS / async-await Scripting in the VS Code Monaco Web IDE — zero frontend rebuild or redeploy required!'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Hệ thống Phân cấp Thực thi 4 Tầng (4-Tier Precedence)' : '1. Four-Tier Execution Precedence (Highest → Lowest)'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">{isVi ? 'Ưu tiên' : 'Priority'}</th>
                  <th className="px-4 py-3">{isVi ? 'Tầng Script' : 'Script Tier'}</th>
                  <th className="px-4 py-3">{isVi ? 'Vị trí lưu & Cấu hình trên Studio' : 'Storage & Studio Location'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-2.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">Tier 1a (Cao nhất)</td>
                  <td className="px-4 py-2.5 font-semibold">Grid Policy Column Script</td>
                  <td className="px-4 py-2.5 font-mono text-xs">column.scriptContent — ColumnPropertiesModal → Tab &lt;&gt; SCRIPT</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-mono text-xs font-bold text-blue-600 dark:text-blue-400">Tier 1b</td>
                  <td className="px-4 py-2.5 font-semibold">Component Script</td>
                  <td className="px-4 py-2.5 font-mono text-xs">node.props.scriptContent — ComponentPropertiesModal → Tab &lt;&gt; SCRIPT</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-mono text-xs font-bold text-violet-600 dark:text-violet-400">Tier 2</td>
                  <td className="px-4 py-2.5 font-semibold">Feature Script</td>
                  <td className="px-4 py-2.5 font-mono text-xs">Page.scriptContent — FeaturePropertiesModal → Tab &lt;&gt; SCRIPT</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-mono text-xs font-bold text-slate-500">Tier 3 (Fallback)</td>
                  <td className="px-4 py-2.5 font-semibold">Code-Behind File (*.bl.ts)</td>
                  <td className="px-4 py-2.5 font-mono text-xs">Page.scriptFile — BaseBL đăng ký qua registerBL()</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. 3 Cú pháp JS được hỗ trợ (Biên dịch có LRU Cache)' : '2. Three Supported JS Syntaxes (Compiled with LRU Cache)'}
          </h2>
          <CodeBlock
            language="javascript"
            title="Feature / Component / Column Inline Script (hỗ trợ đầy đủ async/await)"
            code={`// Cú pháp 1: Standard Function Declaration (Khuyến nghị)
async function SaveReceipt(ctx) {
  const rec = uiforge.data.getFormRecord(ctx.formId || 'default');
  if (!rec.WarehouseId) {
    return uiforge.ui.warn('Vui lòng chọn Kho nhập trước khi lưu!');
  }
  await uiforge.data.saveRecord('WarehouseReceipt', rec);
  uiforge.ui.success('Đã lưu phiếu nhập kho thành công!');
}

// Cú pháp 2: Arrow Function
const OnQuantityChange = (ctx) => {
  const qty = Number(ctx.value || 0);
  const price = Number(uiforge.data.getFieldValue(ctx.formId, 'UnitPrice', 0));
  uiforge.data.setFieldValue(ctx.formId, 'TotalAmount', qty * price);
};

// Cú pháp 3: Method Map Object
let methods = {
  OpenDetail: function (ctx) {
    uiforge.nav.openTab('/warehouse-receipt-detail', { id: ctx.row?.id }, 'Chi tiết phiếu');
  }
};`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. VS Code Monaco Web IDE (Lazy CDN + .d.ts IntelliSense)' : '3. VS Code Monaco Web IDE (Lazy CDN + .d.ts IntelliSense)'}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>
              <strong>Lazy CDN Loading:</strong>{' '}
              {isVi
                ? 'Chỉ nạp Monaco Editor từ CDN khi người dùng mở tab <> SCRIPT — giữ bundle Core nhẹ, tự động fallback sang editor chuẩn khi offline hoặc chạy unit test.'
                : 'Loads Monaco lazily from CDN only when opening the <> SCRIPT tab — keeps the Core bundle lean and gracefully falls back offline or in jsdom tests.'}
            </li>
            <li>
              <strong>Auto-Generated <code>ts:uiforge/core-sdk.d.ts</code>:</strong>{' '}
              {isVi
                ? 'Gõ uiforge. hoặc ctx. (hoặc Ctrl+Space) để nhận gợi ý đầy đủ 11 nhóm Core Engines kèm mô tả JSDoc tiếng Việt.'
                : 'Type uiforge. or ctx. (or Ctrl+Space) for instant IntelliSense across all 11 Core Engine namespaces with rich JSDoc.'}
            </li>
            <li>
              <strong>Studio Productivity:</strong>{' '}
              {isVi
                ? 'Hỗ trợ Format Code (Shift+Alt+F), tay nắm kéo giãn chiều cao theo chiều dọc, chế độ Toàn màn hình (Fullscreen), đồng bộ Light/Dark (vs / vs-dark), bảng tra cứu Core Engines API chèn code 1-click tại con trỏ và tự động hiển thị tên hàm đã khai báo trong UnifiedEventEditor.'
                : 'Supports Format Document (Shift+Alt+F), draggable vertical resize handle, Fullscreen toggle, Light/Dark sync (vs / vs-dark), 1-click Core API snippet insertion at cursor, and automatic function discovery inside UnifiedEventEditor.'}
            </li>
          </ul>
        </div>
      )

    case 'core-engines-sdk':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Mọi Inline UI Script đều được tiêm sẵn đối tượng toàn cục uiforge (gồm đủ 11 nhóm Core Engines chuẩn doanh nghiệp) và đối tượng ngữ cảnh sự kiện ctx. Danh mục này được đồng bộ 1-1 giữa Frontend (coreEngineCatalog.ts), Monaco IDE (.d.ts) và Backend MCP (uiforge://catalog/engines-api).'
              : 'Every Inline UI Script receives the global uiforge SDK (all 11 enterprise Core Engine namespaces) and event context ctx. This catalog is synchronized 1-to-1 across Frontend (coreEngineCatalog.ts), Monaco IDE (.d.ts), and Backend MCP (uiforge://catalog/engines-api).'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Bảng Tra Cứu 11 Nhóm Core Engines SDK (uiforge.*)' : '1. Reference Table: All 11 Core Engine SDK Groups'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Namespace</th>
                  <th className="px-4 py-3">{isVi ? 'Các phương thức chính' : 'Key Methods'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['uiforge.data', 'getFieldValue, setFieldValue, getFormRecord, setFormRecord, queryEntity, getDataset, saveRecord, deleteRecord, applyPopulate, bulkUpsert, aggregate, importRecords, nextCode, requestApproval, approveRecord, rejectRecord, shareRecord'],
                  ['uiforge.nav', 'openTab(route, params?, title?), openPopup(route, params?, title?), closeTab(id?), closePopup(id?)'],
                  ['uiforge.permission', 'evaluateFeature(featureId), evaluateComponent(featureId, nodeId), canWrite(featureId)'],
                  ['uiforge.validate', 'validateField(value, rules), validateForm(record, schemaRules), validateDateSequence(start, end), parseDDMMYYYY(str), evaluateExpression(expr, ctx)'],
                  ['uiforge.cascade', 'getCascadedOptions(allOptions, parentField, parentValue), calculateAutoPopulatedFields(selectedItem, mapping)'],
                  ['uiforge.realtime', 'lockRecord(entityName, recordId), unlockRecord(entityName, recordId)'],
                  ['uiforge.export', 'exportGridToExcel({ fileName, sheetName, columns, rows }), exportCustomData({ fileName, title, columns, rows })'],
                  ['uiforge.report', 'printGridReport(opts), downloadBackendPdfReport(opts), downloadBackendDocxReport(opts), exportPageBundle(pageId), importPageBundle(bundle)'],
                  ['uiforge.theme', 'getConfig(), setMode("light" | "dark")'],
                  ['uiforge.ui', 'success(msg), error(msg), warn(msg), info(msg), confirm(opts), prompt(opts), alert(opts), showSpinner(msg?), hideSpinner(), t(key, fallback?)'],
                  ['uiforge.api', 'get(path), post(path, body), put(path, body), delete(path) — tự gắn JWT Bearer & Branch Header'],
                ].map(([ns, methods]) => (
                  <tr key={ns}>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">{ns}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-700 dark:text-slate-300">{methods}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Các thuộc tính trong đối tượng ngữ cảnh ctx' : '2. Event Context (ctx) Properties'}
          </h2>
          <CodeBlock
            language="ts"
            title="ctx Runtime Properties"
            code={`ctx.uiforge          // Toàn bộ 11 nhóm Core Engines SDK
ctx.value            // Giá trị hiện tại của trường vừa thay đổi
ctx.row              // Dòng dữ liệu hiện tại (khi gọi từ Table / Grid Policy)
ctx.selectedItem     // Bản ghi đầy đủ vừa chọn trong Select / Autocomplete / RecordSelector
ctx.formId           // ID Form hiện tại truyền cho uiforge.data.*
ctx.pageId           // ID số của Feature / Page hiện tại
ctx.componentId      // ID của Component kích hoạt sự kiện
ctx.fieldName        // Tên trường dữ liệu gắn với Component
ctx.dataEngine       // Truy cập trực tiếp Zustand DataEngine state
ctx.navigationEngine // Truy cập trực tiếp NavigationEngine state`}
          />
        </div>
      )

    case 'data-engine':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'useDataEngine là kho trạng thái Zustand trung lập nghiệp vụ chịu trách nhiệm cho Two-Way Form Binding (formRecords & alias forms), bộ đệm dataset, truy vấn OData (/api/core/data/{entity}), Auto-Populate và Dirty Tracking.'
              : 'useDataEngine is the domain-agnostic Zustand store powering Two-Way Form Binding (formRecords & synced forms alias), in-memory datasets, OData queries (/api/core/data/{entity}), Auto-Populate, and Dirty Tracking.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Tháp Ưu Tiên Data Binding (Select / Autocomplete / Table)' : '1. Data Binding Priority Hierarchy'}
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            <li>
              <strong>Dynamic Entity Reference (Ưu tiên số 1):</strong>{' '}
              {isVi
                ? 'Gắn props.reference + props.dataSource (OData $filter) + props.dropdownColumns (tối thiểu 2 cột, vd Code + Name) + props.formatData (vd "{Code} - {Name}") + props.populateField.'
                : 'Bind props.reference + props.dataSource (OData $filter) + props.dropdownColumns + props.formatData + props.populateField.'}
            </li>
            <li>
              <strong>Generic MasterData Table (Ưu tiên số 2):</strong>{' '}
              {isVi
                ? 'Với các danh mục dùng chung chưa có bảng riêng (Khu vực, Đơn vị tính, Tiền tệ...), gắn reference: "MasterData" kèm dataSource: "Type eq \'REGION\' and Active eq true".'
                : 'For shared lookup lists without dedicated tables, bind reference: "MasterData" with dataSource: "Type eq \'REGION\' and Active eq true".'}
            </li>
            <li>
              <strong>Static props.options (Chỉ dùng cho Enum cố định nhỏ):</strong>{' '}
              {isVi
                ? 'Chỉ dùng cho enum tĩnh (Nháp / Đã duyệt / Hủy). ComponentPropertiesModal hiển thị badge cảnh báo nguồn tĩnh và bảng CRUD chỉnh sửa trực tiếp Static Options trong tab CỘT DROPDOWN.'
                : 'Use only for tiny immutable enums. ComponentPropertiesModal displays a static-source badge and a full CRUD editor for Static Options inside the DROPDOWN COLUMNS tab.'}
            </li>
          </ol>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. useDataEngine API</h2>
          <CodeBlock
            language="ts"
            title="useDataEngine Usage"
            code={`import { useDataEngine } from '@kietvpt/uiforge-core'

const engine = useDataEngine.getState()

// 1. Nạp dataset cục bộ (offline hoặc cache)
engine.registerDataset('Warehouse', [
  { id: 1, code: 'KHO-HCM', name: 'Kho Trung Tâm HCM', active: true }
])

// 2. Two-Way Form Binding (tự đồng bộ formRecords & forms + đánh dấu dirty tab)
engine.setFieldValue('receipt_form', 'WarehouseId', 1)

// 3. Auto-Populate theo chuỗi quy tắc metadata
engine.applyPopulate('receipt_form', 'WarehouseName = Name; Address = FullAddress', warehouseObj)

// 4. Truy vấn OData & Lưu bản ghi (tự động POST nếu mới / PUT nếu đã có Id)
const list = await engine.queryEntity('Warehouse', '?$filter=Active eq true&$orderby=Name asc')
const result = await engine.saveRecord('WarehouseReceipt', engine.collectScreenData('receipt_form'), 'receipt_form')`}
          />
        </div>
      )

    case 'event-runner-bl':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'eventRunner điều phối mọi tương tác giao diện (click, change, dblclick, rowClick, actionClick) và vòng đời màn hình (onInit, beforeSave, onSave, afterSave, beforeDelete, onFieldChange, onDispose). eventRunner tự động kiểm tra theo thứ tự 4 tầng: Grid Policy Column Script → Component Script → Feature Script → cuối cùng mới fallback về module *.bl.ts (BaseBL).'
              : 'eventRunner dispatches all UI interactions and screen lifecycles. It resolves handlers strictly across 4 tiers: Grid Policy Column Script → Component Script → Feature Script → *.bl.ts (BaseBL) fallback.'}
          </p>
          <CodeBlock
            language="ts"
            title="orderDetail.bl.ts (Tier 3 BaseBL / defineBL)"
            code={`import { defineBL, registerBL, type BaseBLContext } from '@kietvpt/uiforge-core'

export const OrderDetailBL = defineBL({
  async onInit(ctx: BaseBLContext) {
    console.log('Initialized feature:', ctx.featureId)
  },
  async beforeSave(entity) {
    if (!entity.customerCode) {
      return { valid: false, message: 'Vui lòng chọn khách hàng!' }
    }
    return true
  },
  async onSave(entity, ctx) {
    return ctx.dataEngine?.saveRecord('Order', entity, ctx.pageId)
  },
  async handleApprove(ctx: BaseBLContext) {
    return { success: true, message: 'Đã phê duyệt đơn hàng!' }
  },
})

// Đăng ký vào Core Event Runner
registerBL('orderDetail.bl.ts', OrderDetailBL)`}
          />
        </div>
      )

    case 'validation-cascading':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Validation Engine</h2>
          <p>
            {isVi
              ? 'Hỗ trợ kiểm tra toàn form qua API trực tiếp hoặc uiforge.validate.* trong Inline Script với các luật: required, minLength, maxLength, pattern, containerNo (ISO 6346), dateSequence (so sánh chuỗi ngày DD/MM/YYYY) và custom.'
              : 'Validates fields and forms via direct import or uiforge.validate.* in Inline Scripts: required, minLength, maxLength, pattern, containerNo (ISO 6346), dateSequence (DD/MM/YYYY), and custom rules.'}
          </p>
          <CodeBlock
            language="ts"
            title="validateForm & ISO 6346"
            code={`import { validateForm, validateISO6346ContainerNo } from '@kietvpt/uiforge-core'

const errors = validateForm(
  { containerNo: 'MSCU1234567', etd: '25/11/2026', eta: '20/11/2026' },
  {
    containerNo: [{ rule: 'required' }, { rule: 'containerNo' }],
    etd: [{ rule: 'dateSequence', targetField: 'eta', message: 'ETD phải trước ETA' }],
  }
)

const isoCheck = validateISO6346ContainerNo('MSCU1234567')`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Cascading Engine</h2>
          <CodeBlock
            language="ts"
            title="cascadingRegistry / uiforge.cascade"
            code={`import { getCascadedOptions, calculateAutoPopulatedFields } from '@kietvpt/uiforge-core'

const cities = getCascadedOptions('country', 'VN', 'city')
const populated = calculateAutoPopulatedFields('vendorId', 'V001', formValues)`}
          />
        </div>
      )

    case 'permission-rbac':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'usePermissionEngine (và uiforge.permission.* trong Inline Script) quản lý phân quyền 3 tầng (Feature → Container/Component → Grid Column), hỗ trợ Role Simulation (previewRoleCode) ngay trong Studio, Partial Edit Mode và khóa sửa/xóa theo thời gian.'
              : 'usePermissionEngine (and uiforge.permission.* in Inline Scripts) evaluates 3-tier RBAC (Feature → Component → Grid Column), supports live Role Simulation, Partial Edit Mode, and time-based edit/delete locking.'}
          </p>
          <CodeBlock
            language="ts"
            title="usePermissionEngine & Role Simulation"
            code={`import { usePermissionEngine } from '@kietvpt/uiforge-core'

const perm = usePermissionEngine.getState()
await perm.fetchSecurityMetadata()

// Mô phỏng vai trò 'Sales' ngay lập tức (tự gửi header X-Preview-Role sang Backend)
perm.setPreviewRole('Sales')

const evalResult = perm.evaluateComponentPermission('page_1', textBoxNode)
// => { canRead, canWrite, isReadOnly, shouldHighlightEditable }`}
          />
        </div>
      )

    case 'navigation-realtime-resilience':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Navigation Engine (Multi-Tab & Popup)</h2>
          <CodeBlock
            language="ts"
            title="openTab & openPopup (hoặc uiforge.nav.*)"
            code={`import { openTab, openPopup, closeTab, closePopup } from '@kietvpt/uiforge-core'

openTab('OrderDetail', { id: 101 }, 'Order #101')
openPopup('VendorQuickAdd', {}, 'New Vendor')`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Realtime Engine (SignalR Record Locking & AI Live Push)</h2>
          <CodeBlock
            language="ts"
            title="useRealtimeEngine (hoặc uiforge.realtime.*)"
            code={`import { useRealtimeEngine } from '@kietvpt/uiforge-core'

const rt = useRealtimeEngine.getState()
await rt.connect()
await rt.lockRecord('Order', 101, 'alice')
const lockedByOther = rt.isRecordLocked('Order', 101, 'bob')`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Excel, PDF, DOCX & Global Hotkeys</h2>
          <CodeBlock
            language="ts"
            title="Export, Print & Hotkeys"
            code={`import {
  exportGridToExcel,
  printGridReport,
  downloadBackendPdfReport,
  downloadBackendDocxReport,
  useGlobalHotkeys,
} from '@kietvpt/uiforge-core'

// Phím tắt toàn cục: Alt+\` (đổi tab), Esc (đóng popup), F9/Ctrl+S (onSave), F8 (onApprove), Ctrl+Shift+F (tìm kiếm)
useGlobalHotkeys({ isPreview: true, canEdit: false })

exportGridToExcel({ fileName: 'Orders', columns, rows, includeSummary: true })
printGridReport({ title: 'Order Report', columns, rows, showSignatures: true })`}
          />

          <Callout type="tip" title="Resilience Client (Offline / 502-503 Queue)">
            {isVi
              ? 'Mọi request POST/PUT/PATCH/DELETE gặp lỗi mạng hoặc 502/503/504 được tự động xếp hàng vào localStorage (uiforge_resilience_queue_v1) và phát lại theo thứ tự FIFO mỗi 20 giây hoặc ngay khi có mạng trở lại.'
              : 'Network or 502/503/504 mutations automatically queue in localStorage (uiforge_resilience_queue_v1) and replay FIFO every 20 seconds or immediately upon window.online.'}
          </Callout>
        </div>
      )

    default:
      return null
  }
}
