import type { ReactNode } from 'react'
import type { Locale } from '@/i18n/translations'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { Callout } from '@/components/docs/Callout'

export function renderBackendGuide(slug: string, locale: Locale): ReactNode | null {
  const isVi = locale === 'vi'

  switch (slug) {
    case 'backend-setup':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Backend UIForge.Core (.NET 8) đóng gói sẵn hạ tầng quản trị dữ liệu, phân quyền, phê duyệt, xuất báo cáo và kết nối AI. Bạn chỉ cần cấu hình chuỗi kết nối và viết thêm nghiệp vụ đặc thù bằng giao diện Plugin.'
              : 'UIForge.Core (.NET 8) ships the complete data engine, RBAC, approvals, reporting, and MCP gateway out of the box. Wire your database connection and plug in custom domain logic cleanly.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Hỗ trợ 3 hệ quản trị CSDL (PostgreSQL / SQL Server / SQLite)' : '1. Multi-Database Support (PostgreSQL / SQL Server / SQLite)'}
          </h2>
          <CodeBlock
            language="json"
            title="appsettings.json"
            code={`{
  "DatabaseProvider": "PostgreSQL",
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=my_erp;Username=postgres;Password=***"
  },
  "Jwt": {
    "Key": "YOUR_32_CHAR_SECRET_KEY",
    "Issuer": "UIForge.API",
    "Audience": "UIForge.Client"
  }
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Mở rộng nghiệp vụ riêng: Plugin, Controller Override & Entity Hooks (v2.2)' : '2. Extending Backend Logic: Plugins, Controller Overrides & Hooks (v2.2)'}
          </h2>
          <p>
            {isVi
              ? 'Thay vì sửa thẳng vào mã lõi, doanh nghiệp có thể (a) đóng gói phân hệ bằng IUIForgePlugin, (b) kế thừa UIForgeEntityControllerBase / UIForgeEntityControllerBase<TEntity> để override CreateAsync/UpdateAsync ngay trên route /api/core/data/[controller] trong cùng ACID Transaction, hoặc (c) đăng ký IUIForgeEntityHook chạy song song theo thứ tự Order.'
              : 'Instead of modifying Core internals, teams can (a) register modular IUIForgePlugin units, (b) inherit UIForgeEntityControllerBase / UIForgeEntityControllerBase<TEntity> to override CreateAsync/UpdateAsync on /api/core/data/[controller] inside the same ACID transaction, or (c) register ordered IUIForgeEntityHook interceptors.'}
          </p>
          <CodeBlock
            language="csharp"
            title="VendorController.cs & MyInventoryPlugin.cs"
            code={`using UIForge.Core.Contracts;
using UIForge.Core.Controllers;

// A. Override CRUD trực tiếp cho thực thể Vendor (FE không cần sửa 1 dòng)
[Route("api/core/data/[controller]")]
public sealed class VendorController : UIForgeEntityControllerBase
{
    public override async Task<IActionResult> CreateAsync(JsonElement payload)
    {
        var enriched = UIForgePayloadHelper.MutatePayload(payload, obj =>
        {
            obj["VendorCode"] = $"VND-{DateTime.UtcNow:yyyyMMddHHmmss}";
        });
        return await base.CreateAsync(enriched);
    }

    [HttpPost("sync-erp")]
    [UIForgeCustomAction("sync-vendor-erp", "Đồng bộ nhà cung cấp từ ERP ngoài")]
    public IActionResult SyncErp() => Ok(new { synced = true });
}

// B. Đăng ký trong Program.cs:
builder.Services.AddUIForgeCore<AppDbContext>(builder.Configuration);
builder.Services.AddUIForgePlugin<MyInventoryPlugin>();
builder.Services.AddUIForgeEntityHook<VendorAuditHook>(); // Native C# Order < 1000`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Runtime Server-Side JS Sandbox (Jint 4) & Kho bí mật AES-256-GCM (v2.2.1)' : '3. Runtime Server-Side JS Sandbox (Jint 4) & AES-256-GCM Secrets Vault (v2.2.1)'}
          </h2>
          <p>
            {isVi
              ? 'Đối với các triển khai không có mã nguồn C# tại khách hàng (No-Source / Docker / SaaS), lập trình viên hoặc AI Agent viết logic Backend ngay lúc chạy bằng JavaScript trong hộp cát Jint 4 (entity_hook chạy tại Order >= 1000 hoặc custom_action tại /api/core/actions/{slug}). Mọi script chạy qua Sealed Dry-Run tự động Rollback và chỉ kích hoạt sau khi con người phê duyệt (Four-Eyes ở Production).'
              : 'For no-source / Docker / SaaS deployments, builders and AI agents author server-side JavaScript inside a hardened Jint 4 sandbox (entity_hook at Order >= 1000 or custom_action at /api/core/actions/{slug}). Scripts support sealed auto-rollback Dry-Run testing and require explicit human approval (Four-Eyes in Production).'}
          </p>
          <Callout type="tip" title={isVi ? 'Kho bí mật Write-Only & Chống rò rỉ dữ liệu' : 'Write-Only Secrets Vault & Zero-Exfiltration Guard'}>
            {isVi
              ? 'API key thanh toán / webhook lưu trong CoreSecrets được mã hóa AES-256-GCM (Nonce 12B + Tag 16B + HKDF + AAD theo Chi nhánh) ở chế độ ghi-một-chiều (không bao giờ trả giá trị gốc ra UI hay MCP). Trong Dry-Run, ctx.db.query bị chặn đọc DB thật nếu khóa MCP không có scope data:read.'
              : 'Payment and 3rd-party API keys stored in CoreSecrets use write-only AES-256-GCM encryption (12B Nonce + 16B Tag + HKDF + Branch AAD) and are never returned to Studio or MCP. Dry-Run blocks live ctx.db.query unless the caller holds the data:read scope.'}
          </Callout>
        </div>
      )

    case 'backend-data-api':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. 28 Bảng Core chuẩn (Tự động khởi tạo)' : '1. 28 Standard Core Tables (Auto-Schema)'}
          </h2>
          <p>
            {isVi
              ? 'Toàn bộ bảng lõi kế thừa chuẩn BaseEntity (khóa chính int, Soft Delete Active, thời gian chuẩn UTC và người tạo/sửa) và tự động khởi tạo theo hãng CSDL bạn chọn:'
              : 'All core tables follow BaseEntity conventions (int PK, soft delete, UTC timestamps, audit columns) and auto-initialize for your selected database provider:'}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                g: isVi ? 'Giao diện & Danh mục (5 bảng)' : 'UI & Master Data (5 tables)',
                items: 'Projects, Pages, Components, MasterDatas, UserSettings',
              },
              {
                g: isVi ? 'Người dùng & Phân quyền 3 tầng (6 bảng)' : 'Users & 3-Tier RBAC (6 tables)',
                items: 'Users, Roles, UserRoles, RolePermissions, FeaturePolicies, ComponentPolicies',
              },
              {
                g: isVi ? 'Nghiệp vụ, Duyệt & Cộng tác (8 bảng)' : 'Workflow, Audit & Collaboration (8 tables)',
                items: 'AuditLogs, CoreSequences, ApprovalConfigs, ApprovalInstances, RecordComments, RecordSharePolicies, UiDictionaryEntries, CoreWebhooks',
              },
              {
                g: isVi ? 'Bảng động, Server Sandbox, AI & Session Brain (9 bảng)' : 'Dynamic Entities, Sandbox, AI & Session Brain (9 tables)',
                items: 'CoreDynamicEntities, CoreDynamicFields, CoreBlueprints, McpApiKeys, PageRevisions, CoreServerScripts, CoreServerScriptRevisions, CoreSecrets, CoreWorkSessions',
              },
            ].map((box) => (
              <div
                key={box.g}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1117]"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {box.g}
                </div>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {box.items}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Bảng nghiệp vụ động lúc chạy (Runtime Dynamic Entities)' : '2. Runtime Dynamic Entities'}
          </h2>
          <Callout type="tip" title={isVi ? 'Mở rộng cấu trúc dữ liệu không cần biên dịch lại' : 'Extend Data Models Without Redeploying'}>
            {isVi
              ? 'Ngoài các bảng EF Core truyền thống viết bằng C#, UIForge Core v2.2.1 cho phép định nghĩa thêm bảng và cột nghiệp vụ ngay lúc chạy (lưu metadata ở CoreDynamicEntities / CoreDynamicFields và tạo bảng thật trên PostgreSQL / SQL Server / SQLite) rồi dùng ngay với Generic CRUD, OData Filter và DataGrid. Toàn bộ 27 bảng hệ thống Core được ẩn hoàn toàn khỏi MCP reflection.'
              : 'Alongside standard C# EF Core models, UIForge Core v2.2.1 lets you define new business tables and fields at runtime on PostgreSQL, SQL Server, or SQLite and immediately use them with Generic CRUD, OData filters, and DataGrids. All 27 internal Core system tables are hidden from MCP reflection.'}
          </Callout>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. 18 Nhóm REST API & Realtime Hub' : '3. 18 REST API Controllers & SignalR Hub'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-2.5">{isVi ? 'Nhóm API' : 'API Group'}</th>
                  <th className="px-4 py-2.5">Route</th>
                  <th className="px-4 py-2.5">{isVi ? 'Chức năng' : 'Purpose'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['Auth & Projects', '/api/auth, /api/projects', isVi ? 'Đăng nhập JWT đa chi nhánh & quản lý dự án' : 'Multi-branch JWT login & projects'],
                  ['Pages & Bundles', '/api/pages', isVi ? 'Lưu cây giao diện, nhân bản, bật/tắt, xuất & nhập gói Feature Bundle JSON' : 'Page schema CRUD, clone, toggle, GitOps Feature Bundle export/import'],
                  ['Dynamic Data & Metadata', '/api/core/metadata, /api/core/data/{entity}', isVi ? 'OData CRUD, Bulk Upsert/Delete, Aggregate, Import CSV, Audit & kiểm tra trùng mã' : 'OData CRUD, Bulk ops, Aggregate, CSV Import, Audit & uniqueness checks'],
                  ['Policies & Settings', '/api/core/feature-policies, component-policies, user-settings', isVi ? 'Quản trị Vai trò, Người dùng, Phân quyền 3 tầng, Theme & GridPolicy' : 'Roles, Users, 3-tier RBAC, Theme & GridPolicy persistence'],
                  ['Sequences & Approvals', '/api/core/sequences, /api/core/approvals', isVi ? 'Sinh mã chứng từ tự tăng nguyên tử & phê duyệt đa cấp' : 'Atomic auto-code sequences & multi-level approvals'],
                  ['Files, Export & Reports', '/api/core/files, export, reports', isVi ? 'Upload tệp/ảnh, xuất Excel, kết xuất PDF & trộn mẫu Word (.docx)' : 'File/image uploads, Excel export, PDF & Word (.docx) reports'],
                  ['Server Scripts & Secrets Vault', '/api/core/server-scripts, /api/core/secrets, /api/core/actions/{slug}', isVi ? 'Runtime JS Sandbox (Jint 4), Dry-Run tự rollback, phê duyệt Four-Eyes, kho bí mật AES-256-GCM & Custom Actions' : 'Runtime JS Sandbox (Jint 4), auto-rollback Dry-Run, Four-Eyes approval, AES-256-GCM Vault & Custom Actions'],
                  ['Webhooks, MCP & Blueprints', '/api/core/webhooks, /mcp, /api/core/mcp-keys, /api/core/blueprints', isVi ? 'Webhook an toàn, cổng AI MCP (30 tools), Draft/Live Publish, Rollback 4 lớp & Blueprint Studio' : 'Safe webhooks, MCP Gateway (30 tools), Draft/Live Publish, 4-Layer Rollback & Blueprint Studio'],
                  ['Realtime SignalR Hub', '/hubs/uiforge', isVi ? 'Khóa bản ghi chống sửa đè (LockRecord) & cập nhật màn hình trực tiếp' : 'Multi-user record locking & live UI push'],
                ].map(([name, route, desc]) => (
                  <tr key={name}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">{name}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-blue-700 dark:text-blue-400">{route}</td>
                    <td className="px-4 py-2.5">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )

    default:
      return null
  }
}
