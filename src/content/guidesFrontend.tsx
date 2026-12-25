import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Search } from 'lucide-react'
import type { Locale } from '@/i18n/translations'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { Callout } from '@/components/docs/Callout'
import { ALL_COMPONENTS, COMPONENTS_BY_CATEGORY, type ComponentCategory } from '@/registry'

function ComponentsDirectoryWidget({ locale }: { locale: Locale }) {
  const isVi = locale === 'vi'
  const [query, setQuery] = useState('')
  const [selectedCat, setSelectedCat] = useState<'all' | ComponentCategory>('all')

  const catLabels: Record<'all' | ComponentCategory, string> = {
    all: isVi ? `Tất cả (${ALL_COMPONENTS.length})` : `All (${ALL_COMPONENTS.length})`,
    'form-inputs': isVi ? 'Form & Nhập liệu' : 'Forms & Inputs',
    layout: isVi ? 'Bố cục & Khung chứa' : 'Layout & Containers',
    'data-display': isVi ? 'Bảng & Cộng tác' : 'Data & Collab',
    'navigation-overlay': isVi ? 'Điều hướng & Hộp thoại' : 'Navigation & Overlays',
    'media-utility': isVi ? 'Media & Tiện ích' : 'Media & Utilities',
  }

  const filtered = (selectedCat === 'all' ? ALL_COMPONENTS : COMPONENTS_BY_CATEGORY[selectedCat]).filter(
    (c) => {
      if (!query.trim()) return true
      const q = query.toLowerCase()
      return (
        c.name.toLowerCase().includes(q) ||
        (c.componentType || '').toLowerCase().includes(q) ||
        c.summary.vi.toLowerCase().includes(q) ||
        c.summary.en.toLowerCase().includes(q)
      )
    }
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(catLabels) as ('all' | ComponentCategory)[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCat === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {catLabels[cat]}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isVi ? 'Lọc theo tên hoặc công dụng...' : 'Filter by name or purpose...'}
            className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((comp) => (
          <Link
            key={comp.slug}
            to={`/components/${comp.slug}`}
            className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 dark:border-slate-800 dark:bg-[#0d1117]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="truncate font-mono text-sm font-bold text-blue-700 dark:text-blue-400">
                  {comp.name}
                </span>
                {comp.componentType && (
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    {comp.componentType}
                  </span>
                )}
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {isVi ? comp.summary.vi : comp.summary.en}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function renderFrontendGuide(slug: string, locale: Locale): ReactNode | null {
  const isVi = locale === 'vi'

  switch (slug) {
    case 'introduction':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Khi xây dựng các hệ thống quản trị doanh nghiệp (ERP, CRM, Kho vận, Kế toán, Nhân sự...), đội phát triển thường mất 60–70% thời gian lặp đi lặp lại cho những phần giống nhau: màn hình danh sách, biểu mẫu nhập liệu nhiều cột, bảng chi tiết sửa trực tiếp, phân quyền, nhật ký thay đổi, phê duyệt và xuất báo cáo.'
              : 'When building business applications (ERP, CRM, Inventory, Finance, HR), engineering teams typically spend 60–70% of their effort repeating the same foundation: list screens, multi-column forms, editable line-item grids, permissions, audit trails, approvals, and report exports.'}
          </p>
          <p>
            {isVi
              ? 'UIForge Core ra đời để gánh trọn lớp nền tảng đó dưới dạng gói thư viện sạch (.NET 8 & React/TypeScript), giúp đội ngũ tập trung thời gian vào đúng nghiệp vụ tạo ra lợi thế cho doanh nghiệp.'
              : 'UIForge Core packages that entire operational foundation into clean, reusable libraries (.NET 8 & React/TypeScript), letting your team focus on the business rules that actually differentiate your product.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Mục tiêu UIForge Core hướng tới' : '1. What UIForge Core Aims For'}
          </h2>
          <ul className="space-y-2.5 text-sm">
            {[
              isVi
                ? 'Trung lập nghiệp vụ 100%: Core không bó cứng vào bất kỳ ngành nghề nào. Doanh nghiệp có thể dùng cùng một nền tảng để làm kho vận, sản xuất, bán lẻ hay quản lý dịch vụ.'
                : '100% Domain-Agnostic: The Core is never tied to a single industry — use the same foundation for distribution, manufacturing, retail, or services.',
              isVi
                ? 'Không đánh đổi quyền làm chủ: Mọi nghiệp vụ đặc thù vẫn được viết sạch bằng C# (.NET 8 Plugin) và TypeScript (*.bl.ts) ngay trong dự án của bạn.'
                : 'Zero lock-in on business logic: Custom domain rules live cleanly in your own C# (.NET 8 Plugins) and TypeScript (*.bl.ts) modules.',
              isVi
                ? 'Nhanh cho người dùng cuối, linh hoạt cho người vận hành: Giao diện làm việc hàng ngày chỉ nạp phần Runtime nhẹ; công cụ thiết kế kéo-thả (Studio) chỉ tải khi cần tinh chỉnh màn hình.'
                : 'Fast for end users, flexible for operators: Daily workflows load only the lightweight Runtime; the visual Studio loads on demand when customizing screens.',
              isVi
                ? 'Kết hợp Con người & AI an toàn: Cho phép AI hỗ trợ thiết kế sơ đồ, tạo bảng dữ liệu và dựng màn hình nhưng luôn đi qua phân quyền, cổng duyệt và hoàn tác tức thì.'
                : 'Safe human + AI collaboration: Let AI assist with blueprints, data models, and screens under strict scopes, approval gates, and instant rollback.',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Giá trị thực tế mang lại' : '2. Practical Value Delivered'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                t: isVi ? 'Giảm mạnh thời gian dựng màn hình' : 'Faster screen delivery',
                d: isVi
                  ? '44 thành phần quản trị dựng sẵn (Form, DataGrid sửa trực tiếp, Lọc nâng cao, Biểu đồ, Mã vạch, Audit, Bình luận) dùng chung một chuẩn cấu hình.'
                  : '44 business-ready components (forms, inline editable grids, filters, charts, barcodes, audit timelines, comments) sharing one consistent schema.',
              },
              {
                t: isVi ? 'Phân quyền & kiểm soát chặt chẽ' : 'Built-in governance',
                d: isVi
                  ? 'Phân quyền 3 tầng (Màn hình → Trường → Cột), đa chi nhánh, khóa bản ghi thời gian thực và lưu lịch sử thao tác tự động.'
                  : '3-tier RBAC (Screen → Component → Column), multi-branch data isolation, real-time record locking, and automatic audit logging.',
              },
              {
                t: isVi ? 'Mở rộng dữ liệu không cần gián đoạn' : 'Flexible data evolution',
                d: isVi
                  ? 'Hỗ trợ cả bảng EF Core truyền thống lẫn tạo thêm bảng nghiệp vụ động ngay khi hệ thống đang chạy trên PostgreSQL, SQL Server hoặc SQLite.'
                  : 'Combine typed EF Core tables with runtime Dynamic Entities across PostgreSQL, SQL Server, or SQLite.',
              },
              {
                t: isVi ? 'Đổi giao diện theo từng thương hiệu' : 'White-Label & dynamic themes',
                d: isVi
                  ? 'Tùy biến màu chủ đạo, logo, chế độ Sáng/Tối, mật độ bảng và 4 kiểu thanh điều hướng ngay lúc chạy mà không cần build lại.'
                  : 'Customize brand colors, logos, Light/Dark modes, table density, and 4 navigation shells dynamically at runtime.',
              },
            ].map((card) => (
              <div
                key={card.t}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1117]"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{card.t}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'quick-start':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge Core v2.3.3 tích hợp vào dự án ứng dụng của bạn theo 3 bước gọn gàng: cấu hình registry private (.npmrc / nuget.config) & biến môi trường bắt buộc, gắn lõi Backend (.NET 8) và gắn gói Frontend tách Runtime/Studio.'
              : 'Integrating UIForge Core v2.3.3 takes 3 clean steps: configure private registries (.npmrc / nuget.config) & required secrets, wire the .NET 8 backend, and connect the split Frontend Runtime/Studio entrypoints.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? 'Bước 1: Gắn Backend UIForge.Core (.NET 8)' : 'Step 1: Wire Backend UIForge.Core (.NET 8)'}
          </h2>
          <CodeBlock
            language="csharp"
            title="Program.cs"
            code={`using Microsoft.EntityFrameworkCore;
using UIForge.Core.Extensions;
using UIForge.Core.Hubs;
using UIForge.Core.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Multi-Branch DbContext (PostgreSQL / SQL Server / SQLite)
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped(sp =>
{
    var config = sp.GetRequiredService<IConfiguration>();
    var http = sp.GetService<IHttpContextAccessor>()?.HttpContext;
    var branch = http?.User?.FindFirst("branch")?.Value
                 ?? http?.Request?.Headers["X-Branch"].FirstOrDefault();
    var options = new DbContextOptionsBuilder<AppDbContext>()
        .UseUIForgeDatabase(config, branch)
        .Options;
    return new AppDbContext(options);
});

// 2. Đăng ký lõi UIForge Core v2.3.3 (Auto-Schema, Auth, Rate Limiting, Metadata, MCP, SignalR)
builder.Services.AddProblemDetails();
builder.Services.AddUIForgeCore<AppDbContext>(builder.Configuration);
builder.Services.AddUIForgeJwtAuthentication(builder.Configuration);
builder.Services.AddUIForgeRateLimiting(builder.Configuration);
builder.Services.AddCors(options =>
{
    var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
    options.AddPolicy("HostCors", policy =>
        policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod().AllowCredentials());
});
builder.Services.AddControllers().AddUIForgeControllers();
builder.Services.AddSignalR();

// (Tùy chọn) Đăng ký module nghiệp vụ riêng của bạn
// builder.Services.AddUIForgePlugin<MyBusinessPlugin>(builder.Configuration);

var app = builder.Build();

app.UseUIForgeExceptionHandler();
app.UseUIForgeSecurityHeaders();
app.UseCors("HostCors");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

// 3. Tự động đồng bộ schema Core theo PostgreSQL / SQL Server / SQLite
await app.UseUIForgeAutoSchemaAsync();

app.MapUIForgeHealthChecks();
app.MapControllers();
app.MapHub<UIForgeHub>("/hubs/uiforge");

app.Run();`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi
              ? 'Bước 2: Gắn Frontend (@uiforge-sdk/core/runtime + lazy studio)'
              : 'Step 2: Connect Frontend (@uiforge-sdk/core/runtime + lazy studio)'}
          </h2>
          <p>
            {isVi
              ? 'Từ v2.0, tầng nghiệp vụ và khởi tạo API chỉ nhập từ /runtime để giữ gói tải ban đầu gọn nhẹ. Trình thiết kế Studio được nạp lười (React.lazy) từ /studio.'
              : 'Starting in v2.0, business logic modules and API setup import strictly from /runtime for a fast initial load, while the Studio shell loads lazily from /studio.'}
          </p>
          <CodeBlock
            language="tsx"
            title="src/App.tsx"
            code={`import React, { Suspense } from 'react'
import { setApiBaseUrl } from '@uiforge-sdk/core/runtime'
import '@uiforge-sdk/core/style.css'
import './logic' // Đăng ký các module *.bl.ts của dự án

const LazyUIForgeApp = React.lazy(() =>
  import('@uiforge-sdk/core/studio').then((m) => ({ default: m.UIForgeApp }))
)

setApiBaseUrl(import.meta.env.VITE_API_URL || window.location.origin)

export function App() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Đang khởi tạo...</div>}>
      <LazyUIForgeApp />
    </Suspense>
  )
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? 'Bước 3: Thứ tự nạp CSS, Registry & Biến môi trường bắt buộc' : 'Step 3: CSS Order, Private Registries & Required Secrets'}
          </h2>
          <CodeBlock
            language="bash"
            title=".npmrc / nuget.config / Required Environment Variables"
            code={`# .npmrc (Frontend private GitHub Packages)
@uiforge-sdk:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}

# nuget.config (Backend private GitHub Packages)
# Add packageSource "https://nuget.pkg.github.com/uiforge-sdk/index.json"

# Required secrets (Production fail-fast)
UIFORGE_SECRET_MASTER_KEY=<base64-or-32-byte-random-key>
UIFORGE_INIT_ADMIN_PASSWORD=<strong-initial-admin-password>`}
          />
          <Callout type="info" title={isVi ? 'Giữ ổn định giao diện khi dùng cùng Tailwind' : 'Preventing Tailwind Cascade Conflicts'}>
            {isVi
              ? 'Trong src/main.tsx, luôn import ./index.css của ứng dụng trước khi import App (nơi nạp @uiforge-sdk/core/style.css) để các lớp nền tảng và lưới hộp thoại của Core không bị ghi đè.'
              : 'In src/main.tsx, always import your app ./index.css before App (which imports @uiforge-sdk/core/style.css) so Core layout utilities stay intact.'}
          </Callout>
        </div>
      )

    case 'architecture':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Tách biệt Runtime & Studio (v2.0)' : '1. Runtime vs Studio Separation (v2.0)'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Entrypoint</th>
                  <th className="px-4 py-3">{isVi ? 'Nội dung' : 'Contents'}</th>
                  <th className="px-4 py-3">{isVi ? 'Khi nào dùng' : 'When to Use'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-3 font-mono font-semibold text-blue-700 dark:text-blue-400">
                    @uiforge-sdk/core/runtime
                  </td>
                  <td className="px-4 py-3">
                    {isVi
                      ? '44 Components, ComponentRenderer, PermissionGuard, 11 Core Engines SDK, Auth & Stores'
                      : '44 Components, ComponentRenderer, PermissionGuard, 11 Core Engines SDK, Auth & Stores'}
                  </td>
                  <td className="px-4 py-3">
                    {isVi ? 'Mọi màn hình người dùng cuối & các file *.bl.ts' : 'End-user screens & all *.bl.ts logic modules'}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                    @uiforge-sdk/core/studio
                  </td>
                  <td className="px-4 py-3">
                    {isVi
                      ? 'UIForgeApp, Visual Canvas, PropertyPanel, Monaco Script Editor, ServerScriptsModal, CodeReviewDrawerModal, Blueprint & MCP Modals'
                      : 'UIForgeApp, Visual Canvas, PropertyPanel, Monaco Script Editor, ServerScriptsModal, CodeReviewDrawerModal, Blueprint & MCP Modals'}
                  </td>
                  <td className="px-4 py-3">
                    {isVi ? 'Nạp lười (React.lazy) cho quản trị viên / lập trình viên' : 'Lazy-loaded via React.lazy for admins / builders'}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    @uiforge-sdk/core/style.css
                  </td>
                  <td className="px-4 py-3">
                    {isVi ? 'Hệ thống Design Tokens (--uf-*) và lớp bảo vệ bố cục' : 'Semantic Design Tokens (--uf-*) and layout utilities'}
                  </td>
                  <td className="px-4 py-3">{isVi ? 'Nạp 1 lần trong App.tsx' : 'Imported once in App.tsx'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Cấu trúc màn hình theo ComponentNode JSON' : '2. Schema-Driven Screens (ComponentNode)'}
          </h2>
          <p>
            {isVi
              ? 'Mỗi màn hình trong UIForge là một cây JSON chuẩn hóa. Mọi thành phần đều hỗ trợ chia lưới 12 cột (colSpan), quy tắc ẩn/khóa động (showExp / disabledExp) và liên kết trực tiếp dữ liệu DB.'
              : 'Every screen is stored as a clean JSON component tree supporting 12-column grids (colSpan), declarative rules (showExp / disabledExp), and direct database binding.'}
          </p>
          <CodeBlock
            language="json"
            title="ComponentNode Example"
            code={`{
  "id": "fld_total_amount",
  "type": "Number",
  "props": {
    "label": "Thành tiền",
    "colSpan": 4,
    "precision": 0,
    "thousandsSeparator": true,
    "showExp": "Status != 'Draft'",
    "disabledExp": "IsLocked == true"
  },
  "dataBinding": { "fieldName": "TotalAmount" }
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Giao diện động (Dynamic Theme & 4 Shell Layouts)' : '3. Dynamic Theme & 4 Shell Layouts'}
          </h2>
          <p>
            {isVi
              ? 'Toàn bộ màu sắc, độ bo góc, mật độ hiển thị và vị trí nhãn Form đều dùng biến CSS ngữ nghĩa (--uf-*), cho phép từng doanh nghiệp hoặc người dùng đổi giao diện tức thì không cần tải lại trang:'
              : 'All colors, border radius, density, and form label positions run on semantic CSS variables (--uf-*), allowing instant runtime branding without rebuilding:'}
          </p>
          <CodeBlock
            language="ts"
            title="setDefaultTheme"
            code={`import { setDefaultTheme } from '@uiforge-sdk/core/runtime'

setDefaultTheme({
  mode: 'light',                 // 'light' | 'dark'
  shellLayout: 'sidebar-left',   // 'sidebar-left' | 'top-nav' | 'dual-rail' | 'mix-header'
  density: 'standard',           // 'compact' | 'standard' | 'comfortable'
  radius: 'modern',              // 'sharp' | 'modern' | 'soft'
  formLabelPosition: 'top',      // 'left' | 'top' | 'bottom'
  branding: { appName: 'My Enterprise ERP', primaryColor: '#1e40af' },
})`}
          />
        </div>
      )

    case 'components-overview':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Thư viện UIForge Core cung cấp sẵn 44 thành phần hướng thẳng vào nhu cầu phần mềm quản trị doanh nghiệp. Bấm vào bất kỳ thẻ nào bên dưới để xem rõ tác dụng, kịch bản dùng thử trực tiếp và bảng thuộc tính.'
              : 'UIForge Core ships 44 components tailored for business software. Click any card below to view its practical use cases, interactive scenarios, and props reference.'}
          </p>
          <ComponentsDirectoryWidget locale={locale} />
        </div>
      )

    case 'business-logic':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge cho phép bạn chọn cách viết logic phù hợp nhất với từng tình huống: viết nhanh ngay trên Studio cho các quy tắc gọn nhẹ, hoặc tổ chức thành module TypeScript (*.bl.ts) cho nghiệp vụ phức tạp cần kiểm soát chặt bằng Git.'
              : 'UIForge lets you choose the right authoring layer for each rule: write quick inline logic right inside Studio, or organize complex domain workflows in typed *.bl.ts modules under Git.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Thứ tự ưu tiên 4 tầng khi sự kiện chạy' : '1. 4-Tier Event Resolution Priority'}
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            <li>
              <strong>{isVi ? 'Tầng 1a — Grid Column Script:' : 'Tier 1a — Grid Column Script:'}</strong>{' '}
              {isVi
                ? 'Logic gắn trực tiếp trên một cột của ForgeTable (ví dụ bấm nút hành động trên từng dòng).'
                : 'Logic scoped to a specific ForgeTable column (e.g., per-row action buttons).'}
            </li>
            <li>
              <strong>{isVi ? 'Tầng 1b — Component Script:' : 'Tier 1b — Component Script:'}</strong>{' '}
              {isVi
                ? 'Logic gắn trên từng nút bấm hoặc trường nhập liệu (soạn trong Component Properties → Tab SCRIPT bằng Monaco IDE).'
                : 'Logic attached to a specific button or input field via the Studio Monaco IDE.'}
            </li>
            <li>
              <strong>{isVi ? 'Tầng 2 — Feature Script:' : 'Tier 2 — Feature Script:'}</strong>{' '}
              {isVi
                ? 'Logic dùng chung cho toàn bộ màn hình (lưu cùng schema trang trên DB).'
                : 'Screen-wide logic persisted alongside the page schema.'}
            </li>
            <li>
              <strong>{isVi ? 'Tầng 3 — External *.bl.ts (BaseBL):' : 'Tier 3 — External *.bl.ts (BaseBL):'}</strong>{' '}
              {isVi
                ? 'Module TypeScript trong ứng dụng Host, hỗ trợ vòng đời onInit, beforeSave, onSave.'
                : 'Typed Host App TypeScript modules with full onInit, beforeSave, and onSave lifecycle hooks.'}
            </li>
          </ol>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Ví dụ Inline Script trong Studio (Monaco IDE)' : '2. Inline Script Example (Studio Monaco IDE)'}
          </h2>
          <CodeBlock
            language="js"
            title="Feature / Component Script"
            code={`async function onApproveOrder(ctx) {
  const ok = await uiforge.ui.confirm({
    title: 'Xác nhận phê duyệt',
    message: 'Bạn có chắc muốn duyệt chứng từ ' + ctx.row.code + '?'
  });
  if (!ok) return;

  await uiforge.ui.withLoading('Đang duyệt...', async () => {
    await uiforge.data.approveRecord('PurchaseOrder', ctx.row.id, 'Đã kiểm tra đủ điều kiện');
    uiforge.ui.success('Phê duyệt thành công!');
  });
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Ví dụ Module *.bl.ts trong Host App' : '3. Host App *.bl.ts Module Example'}
          </h2>
          <CodeBlock
            language="ts"
            title="src/logic/order.bl.ts"
            code={`import { defineBL, registerBL } from '@uiforge-sdk/core/runtime'

const orderBL = defineBL({
  async beforeSave(entity, ctx) {
    if (!entity?.VendorId) {
      ctx?.uiforge?.ui?.warn('Vui lòng chọn Nhà cung cấp trước khi lưu.')
      return { valid: false, message: 'Vui lòng chọn Nhà cung cấp trước khi lưu.' }
    }
    return { valid: true }
  },
})

registerBL('order.bl.ts', orderBL)`}
          />
        </div>
      )

    case 'core-engines-sdk':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Toàn bộ 11 nhóm hàm SDK được cung cấp sẵn qua đối tượng toàn cục uiforge.* (trong Inline Script) hoặc import trực tiếp từ @uiforge-sdk/core/runtime (trong TypeScript).'
              : 'All 11 runtime SDK namespaces are available directly via uiforge.* inside inline scripts or imported from @uiforge-sdk/core/runtime in TypeScript.'}
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Namespace</th>
                  <th className="px-4 py-3">{isVi ? 'Chức năng chính' : 'Purpose'}</th>
                  <th className="px-4 py-3">{isVi ? 'Hàm tiêu biểu' : 'Key Methods'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['uiforge.data', isVi ? 'Đọc/ghi Form, truy vấn OData, CRUD, hàng loạt, tổng hợp, nhập CSV, phê duyệt & sinh mã' : 'Form state, OData query, CRUD, bulk ops, aggregate, import, approval & auto-code', 'getFormRecord, setFieldValue, queryEntity, saveRecord, patchRecord, bulkUpsert, aggregate, importRecords, nextCode, requestApproval, approveRecord, rejectRecord'],
                  ['uiforge.nav', isVi ? 'Mở/đóng màn hình dạng Tab đa nhiệm hoặc Popup Modal' : 'Multi-tab and popup modal navigation', 'openTab, openPopup, closeTab, closePopup'],
                  ['uiforge.permission', isVi ? 'Kiểm tra quyền động theo người dùng & vai trò' : 'Dynamic RBAC evaluation', 'evaluateFeature, evaluateComponent, canWrite'],
                  ['uiforge.validate', isVi ? 'Kiểm tra hợp lệ dữ liệu, ngày tháng & biểu thức điều kiện' : 'Form validation, dates & safe expression rules', 'validateField, validateForm, validateDateSequence, parseDDMMYYYY, evaluateExpression'],
                  ['uiforge.cascade', isVi ? 'Lọc Dropdown phụ thuộc cha-con & tự điền trường liên quan' : 'Dependent dropdowns & auto-populate', 'getCascadedOptions, calculateAutoPopulatedFields'],
                  ['uiforge.realtime', isVi ? 'Khóa/mở khóa bản ghi thời gian thực chống sửa đè' : 'SignalR real-time record locking', 'lockRecord, unlockRecord'],
                  ['uiforge.export', isVi ? 'Xuất dữ liệu bảng ra file Excel (hỗ trợ tùy chọn cột & gộp nhóm)' : 'Excel export with column selection & grouped headers', 'exportGridToExcel, exportCustomData'],
                  ['uiforge.report', isVi ? 'In bảng A4/Landscape & tải báo cáo PDF / DOCX từ Backend' : 'Print views and server PDF / DOCX reports', 'printGridReport, downloadBackendPdfReport, downloadBackendDocxReport'],
                  ['uiforge.theme', isVi ? 'Đọc và đổi chế độ giao diện Sáng/Tối ở Runtime' : 'Runtime theme control', 'getConfig, setMode'],
                  ['uiforge.ui', isVi ? 'Thông báo Toast, hộp thoại xác nhận/nhập lý do, Loading & đa ngôn ngữ' : 'Toasts, confirm/prompt/alert dialogs, global loading & i18n', 'success, warn, error, info, confirm, prompt, alert, withLoading, t'],
                  ['uiforge.api', isVi ? 'Gọi HTTP API tự động đính kèm JWT Token & Branch Header' : 'Authenticated HTTP client with auto JWT & branch headers', 'get, post, put, delete'],
                ].map(([ns, desc, methods]) => (
                  <tr key={ns}>
                    <td className="px-4 py-3 font-mono font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">
                      {ns}
                    </td>
                    <td className="px-4 py-3">{desc}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {methods}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )

    case 'security-rbac':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Phần mềm doanh nghiệp đòi hỏi kiểm soát chặt ai được xem gì, sửa cột nào và truy vết được mọi thay đổi. UIForge Core tích hợp sẵn lớp quản trị bảo mật ngay từ tầng lõi.'
              : 'Enterprise systems require strict control over who can view or edit every field and full traceability for every action. UIForge Core builds these controls into the core layer.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Phân quyền 3 tầng (Feature → Component → Column)' : '1. 3-Tier Dynamic RBAC'}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>
              <strong>{isVi ? 'Tầng 1 — Màn hình (FeaturePolicy):' : 'Tier 1 — Screen (FeaturePolicy):'}</strong>{' '}
              {isVi ? 'Kiểm soát quyền Xem, Tạo/Sửa, Xóa, Xuất dữ liệu cho từng vai trò.' : 'Controls Read, Write, Delete, and Export access per role.'}
            </li>
            <li>
              <strong>{isVi ? 'Tầng 2 — Thành phần (ComponentPolicy):' : 'Tier 2 — Component (ComponentPolicy):'}</strong>{' '}
              {isVi ? 'Ẩn nút bấm nhạy cảm (như "Phê duyệt", "Xóa") hoặc chuyển từng ô nhập sang chỉ đọc theo vai trò.' : 'Hide sensitive buttons (e.g., Approve, Delete) or turn specific fields read-only per role.'}
            </li>
            <li>
              <strong>{isVi ? 'Tầng 3 — Cột bảng (Grid Column Permission):' : 'Tier 3 — Grid Column:'}</strong>{' '}
              {isVi ? 'Ẩn các cột nhạy cảm (giá vốn, biên lợi nhuận) hoặc khóa sửa từng cột ngay trong ForgeTable.' : 'Hide sensitive grid columns (cost price, margin) or lock editing per column inside ForgeTable.'}
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. An toàn dữ liệu & Vận hành doanh nghiệp' : '2. Enterprise Data & Operational Safety'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                t: isVi ? 'Kiểm tra phía Máy chủ (Fail-Closed)' : 'Server-Side Fail-Closed Checks',
                d: isVi
                  ? 'Mọi API dữ liệu, phê duyệt và công cụ AI đều kiểm tra JWT, quyền hạn và chi nhánh trực tiếp trên máy chủ.'
                  : 'All data, approval, and AI endpoints enforce JWT, role permissions, and branch context server-side.',
              },
              {
                t: isVi ? 'Nhật ký kiểm toán & Phê duyệt đa cấp' : 'Audit Trail & Multi-Level Approvals',
                d: isVi
                  ? 'Ghi lại đầy đủ lịch sử sửa/xóa kèm lý do thay đổi (ReasonOfChange UTF-8) và quy trình duyệt nhiều cấp.'
                  : 'Tracks every change with UTF-8 ReasonOfChange and supports configurable multi-level approval workflows.',
              },
              {
                t: isVi ? 'Truy vấn tham số hóa & Bảo vệ bảng lõi' : 'Parameterized Queries & Protected Tables',
                d: isVi
                  ? 'Ngăn chặn SQL Injection ở cả truy vấn tĩnh lẫn bảng động, đồng thời khóa bảo vệ toàn bộ bảng hệ thống.'
                  : 'Prevents SQL injection across static and dynamic queries while protecting core system tables.',
              },
              {
                t: isVi ? 'Sandbox cho Script & Bảo vệ Webhook' : 'Script Sandbox & Webhook Guard',
                d: isVi
                  ? 'Biểu thức hiển thị chạy qua bộ phân tích an toàn không dùng eval; Webhook chặn gọi ngược vào mạng nội bộ.'
                  : 'Declarative expressions run in a safe parser without eval, and outbound webhooks block internal network SSRF.',
              },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1117]"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{item.t}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      )

    default:
      return null
  }
}
