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
            title="appsettings.json (Production v2.3.3)"
            code={`{
  "Database": {
    "Provider": "PostgreSQL"
  },
  "ConnectionStrings": {
    "BranchTemplate": "Host=localhost;Port=5432;Database=uiforge_{branch};Username=postgres;Password=***"
  },
  "Branching": {
    "DefaultBranch": "Main",
    "AllowedBranches": ["Main"]
  },
  "UIForge": {
    "DemoMode": false,
    "SecretMasterKey": "YOUR_BASE64_OR_32_BYTE_MASTER_KEY",
    "Governance": {
      "EnforceHardGates": true
    },
    "Sandbox": {
      "AllowedHttpDomains": ["api.your-partner.com"]
    }
  },
  "Jwt": {
    "Key": "YOUR_32_CHAR_RANDOM_JWT_SECRET_KEY",
    "Issuer": "UIForge",
    "Audience": "UIForgeClient",
    "ExpiresMinutes": 30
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
            code={`using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using UIForge.Core.Contracts;
using UIForge.Core.Controllers;
using UIForge.Core.Data;

// A. Override CRUD trực tiếp cho thực thể Vendor (FE không cần sửa 1 dòng)
[Route("api/core/data/[controller]")]
public sealed class VendorController : UIForgeEntityControllerBase
{
    public VendorController(UIForgeDbContext db) : base(db) { }

    public override async Task<IActionResult> CreateAsync(JsonElement payload)
    {
        var enriched = UIForgePayloadHelper.Mutate(payload, obj =>
        {
            obj["VendorCode"] = $"VND-{DateTime.UtcNow:yyyyMMddHHmmss}";
        });
        return await base.CreateAsync(enriched);
    }

    [HttpPost("sync-erp")]
    [UIForgeCustomAction("sync-vendor-erp", Description = "Đồng bộ nhà cung cấp từ ERP ngoài")]
    public IActionResult SyncErp() => Ok(new { synced = true });
}

// B. Đăng ký trong Program.cs:
builder.Services.AddUIForgeCore<AppDbContext>(builder.Configuration);
builder.Services.AddUIForgePlugin<MyInventoryPlugin>(builder.Configuration);
builder.Services.AddUIForgeEntityHook<VendorAuditHook>(); // Native C# Order < 1000`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Runtime Server-Side JS Sandbox (Jint 4) & Kho bí mật AES-256-GCM (v2.3.3)' : '3. Runtime Server-Side JS Sandbox (Jint 4) & AES-256-GCM Secrets Vault (v2.3.3)'}
          </h2>
          <p>
            {isVi
              ? 'Đối với các triển khai không có mã nguồn C# tại khách hàng (No-Source / Docker / SaaS), lập trình viên hoặc AI Agent viết logic Backend ngay lúc chạy bằng JavaScript trong hộp cát Jint 4 (entity_hook chạy tại Order >= 1000 hoặc custom_action tại /api/core/actions/{slug}). Mọi script chạy qua Sealed Dry-Run tự động Rollback và chỉ kích hoạt sau khi con người phê duyệt (Four-Eyes ở Production).'
              : 'For no-source / Docker / SaaS deployments, builders and AI agents author server-side JavaScript inside a hardened Jint 4 sandbox (entity_hook at Order >= 1000 or custom_action at /api/core/actions/{slug}). Scripts support sealed auto-rollback Dry-Run testing and require explicit human approval (Four-Eyes in Production).'}
          </p>
          <Callout type="tip" title={isVi ? 'Kho bí mật Write-Only & Chống rò rỉ dữ liệu' : 'Write-Only Secrets Vault & Zero-Exfiltration Guard'}>
            {isVi
              ? 'API key thanh toán / webhook lưu trong Kho Bí Mật được mã hóa AES-256-GCM (Nonce 12B + Tag 16B + HKDF + AAD theo Chi nhánh) ở chế độ ghi-một-chiều (không bao giờ trả giá trị gốc ra UI hay MCP). Trong Dry-Run, ctx.db.query bị chặn đọc DB thật nếu khóa MCP không có scope data:read.'
              : 'Payment and 3rd-party API keys stored in the Secrets Vault use write-only AES-256-GCM encryption (12B Nonce + 16B Tag + HKDF + Branch AAD) and are never returned to Studio or MCP. Dry-Run blocks live ctx.db.query unless the caller holds the data:read scope.'}
          </Callout>
        </div>
      )

    case 'backend-data-api':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Hạ tầng Lưu trữ Lõi (Tự động khởi tạo theo CSDL)' : '1. Managed Core Storage Domains (Auto-Schema)'}
          </h2>
          <p>
            {isVi
              ? 'Toàn bộ phân hệ lưu trữ lõi tuân thủ chuẩn khóa chính int, Soft Delete, dấu thời gian UTC và kiểm toán thay đổi; tự động khởi tạo an toàn theo PostgreSQL, SQL Server hoặc SQLite thông qua UseUIForgeAutoSchemaAsync(). Các bảng hệ thống nội bộ được cô lập hoàn toàn khỏi Dynamic CRUD và MCP reflection:'
              : 'All managed core storage domains follow standard integer PK, soft-delete, UTC timestamp, and audit conventions, auto-provisioning cleanly across PostgreSQL, SQL Server, and SQLite via UseUIForgeAutoSchemaAsync(). Internal system tables are isolated from Dynamic CRUD and MCP reflection:'}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                g: isVi ? 'Giao diện, Bố cục & Danh mục chung' : 'UI Schemas, Settings & Master Catalogs',
                items: isVi
                  ? 'Lưu trữ Dự án, Cây màn hình, Thành phần UI, Danh mục tra cứu dùng chung (MasterData) và Tùy chọn giao diện/bảng theo người dùng.'
                  : 'Projects, hierarchical screens, component trees, shared MasterData catalogs, and per-user theme/grid preferences.',
              },
              {
                g: isVi ? 'Định danh & Phân quyền 3 tầng (RBAC + Field Masking)' : 'Identity & 3-Tier RBAC + Field Masking',
                items: isVi
                  ? 'Quản trị Người dùng, Vai trò, Chính sách màn hình và Che giấu/khóa sửa cấp từng trường dữ liệu theo vai trò.'
                  : 'Users, roles, feature-level policies, and field-level read masking and write restrictions.',
              },
              {
                g: isVi ? 'Quy trình Phê duyệt, Sinh mã & Cộng tác' : 'Approvals, Atomic Sequences & Collaboration',
                items: isVi
                  ? 'Nhật ký kiểm toán (Audit), Bộ sinh mã tự tăng nguyên tử đa node, Phê duyệt đa cấp, Bình luận, Chia sẻ bản ghi, Đa ngôn ngữ và Webhook an toàn.'
                  : 'Audit trails, multi-node atomic document numbering, multi-level approvals, comments, record sharing, runtime i18n, and SSRF-safe webhooks.',
              },
              {
                g: isVi ? 'Thực thể động, Sandbox, Blueprint & AI Governance' : 'Dynamic Entities, Sandbox, Blueprints & AI Governance',
                items: isVi
                  ? 'Siêu dữ liệu bảng động lúc chạy, Bản thiết kế kiến trúc & Cổng duyệt (Gates), Phiên bản màn hình Draft/Live, Server Scripts Jint 4, Kho bí mật mã hóa và Trạng thái phiên làm việc AI.'
                  : 'Runtime dynamic entity metadata, architecture blueprints & human gates, Draft/Live page revisions, Jint 4 server scripts, encrypted secrets vault, and persistent AI session state.',
              },
            ].map((box) => (
              <div
                key={box.g}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1117]"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {box.g}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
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
              ? 'Ngoài các bảng EF Core truyền thống viết bằng C#, UIForge Core v2.3.3 cho phép định nghĩa thêm bảng và cột nghiệp vụ ngay lúc chạy trên PostgreSQL, SQL Server hoặc SQLite rồi dùng ngay với Generic CRUD, OData Filter và DataGrid. Mọi bảng nội bộ của Core đều được bảo vệ và ẩn khỏi MCP reflection.'
              : 'Alongside standard C# EF Core models, UIForge Core v2.3.3 lets you define new business tables and fields at runtime on PostgreSQL, SQL Server, or SQLite and immediately use them with Generic CRUD, OData filters, and DataGrids. All internal Core system tables are protected and hidden from MCP reflection.'}
          </Callout>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. 21 Nhóm REST API & Realtime Hub' : '3. 21 REST API Controllers & SignalR Hub'}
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
