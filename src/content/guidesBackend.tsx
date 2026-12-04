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
              ? 'UIForge.Core v1.2.0 (.NET 8.0) cung cấp toàn bộ động cơ Metadata động, OData Query, Bulk/Aggregate/Import, AutoCode Sequence, Approval Workflow, Comments/Mentions, Record Sharing, i18n Dictionary, Channel Webhooks (chống SSRF), Multi-DB (PostgreSQL / SQL Server / SQLite), Multi-Branch, SignalR Record Locking, Cổng MCP 2025-03-26 tích hợp sẵn và bộ xuất Excel/PDF/DOCX Zero-Dependency.'
              : 'UIForge.Core v1.2.0 (.NET 8.0) provides the generic Dynamic Metadata Engine, OData querying, Bulk/Aggregate/Import, AutoCode Sequences, Approval Workflows, Comments/Mentions, Record Sharing, i18n Dictionary, SSRF-guarded Channel Webhooks, Multi-DB (PostgreSQL / SQL Server / SQLite), Multi-Branch routing, SignalR Record Locking, Built-in MCP 2025-03-26 Server, and Zero-Dependency Excel/PDF/DOCX generators.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">appsettings.json</h2>
          <CodeBlock
            language="json"
            title="appsettings.json"
            code={`{
  "Database": { "Provider": "PostgreSQL" },
  "ConnectionStrings": {
    "BranchTemplate": "Host=localhost;Port=5432;Database=uiforge_{branch};Username=postgres;Password=postgres"
  },
  "Branching": { "DefaultBranch": "BetaV1" },
  "Jwt": {
    "Key": "Min-32-Bytes-Secret-Key-Change-In-Production",
    "Issuer": "UIForge.API",
    "Audience": "UIForge.Client",
    "ExpiresHours": 12
  }
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? 'Program.cs (v1.2.0 — 21-Table Auto-Schema + MCP Gateway)' : 'Program.cs (v1.2.0 — 21-Table Auto-Schema + MCP Gateway)'}
          </h2>
          <p>
            {isVi
              ? 'Chỉ cần 4 dòng cấu hình chuẩn — Core tự động đồng bộ toàn bộ 21 bảng lõi (gồm Sequences, Approvals, Comments, Dictionary, Webhooks, RecordShares, McpApiKeys & PageRevisions) + bảng nghiệp vụ trên PostgreSQL, SQL Server hoặc SQLite, đồng thời bật sẵn endpoint POST /mcp.'
              : 'With 4 clean wiring calls, Core auto-bootstraps all 21 core tables (including Sequences, Approvals, Comments, Dictionary, Webhooks, RecordShares, McpApiKeys & PageRevisions) plus domain tables on PostgreSQL, SQL Server, or SQLite, and automatically exposes POST /mcp.'}
          </p>
          <CodeBlock
            language="csharp"
            title="Program.cs (UIForge.Core v1.2.0)"
            code={`builder.Services.AddUIForgeCore<AppDbContext>(builder.Configuration, opts =>
{
    opts.AutoMigrateSchema = true;
    opts.SeedDefaultAdmin = true;
    opts.SeedDefaultRoles = true;
});
builder.Services.AddUIForgeJwtAuthentication(builder.Configuration);
builder.Services.AddControllers().AddUIForgeControllers(); // Tự động đăng ký đủ 18 Controllers + POST /mcp
builder.Services.AddSignalR();

var app = builder.Build();

// Tự động tạo & nâng cấp 21 bảng lõi + bảng nghiệp vụ đa chi nhánh
await app.UseUIForgeAutoSchemaAsync();

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapHub<UIForgeHub>("/hubs/uiforge");
app.Run();`}
          />

          <Callout type="info" title={isVi ? 'Bảo mật Enterprise Fail-Closed (v1.2.0)' : 'Enterprise Fail-Closed Security (v1.2.0)'}>
            {isVi
              ? 'Mọi REST Controller & UIForgeHub đều yêu cầu [Authorize] JWT; RequireEntityPermission hoạt động theo cơ chế Fail-Closed; cổng POST /mcp xác thực độc lập bằng McpAuthService (Scoped SHA-256 API Key); CoreWebhookDispatcher chặn toàn bộ IP nội bộ/loopback/link-local chống SSRF; mật khẩu băm bằng PBKDF2-HMAC-SHA256.'
              : 'All REST Controllers & UIForgeHub enforce JWT [Authorize]; RequireEntityPermission is fail-closed; POST /mcp authenticates independently via McpAuthService (Scoped SHA-256 API Key); CoreWebhookDispatcher blocks private/loopback/link-local IPs against SSRF; passwords use PBKDF2-HMAC-SHA256.'}
          </Callout>
        </div>
      )

    case 'backend-entities':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Mọi bảng nghiệp vụ của doanh nghiệp kế thừa BaseEntity để được DynamicMetadataController tự động khám phá, hỗ trợ Xóa Mềm (Active = false), Audit Trail và tự động hiển thị trong MCP tool uiforge_list_entities.'
              : 'All domain tables inherit from BaseEntity for automatic discovery by DynamicMetadataController, Soft Delete (Active = false), Audit Trail, and live reflection via MCP tool uiforge_list_entities.'}
          </p>
          <CodeBlock
            language="csharp"
            title="BaseEntity & Custom AppDbContext"
            code={`public abstract class BaseEntity
{
    public int Id { get; set; }
    public bool Active { get; set; } = true;
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    public string? CreatedBy { get; set; }
    public DateTime? UpdatedDate { get; set; }
    public string? UpdatedBy { get; set; }
}

public class AppDbContext : UIForgeDbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}
    public DbSet<Warehouse> Warehouses => Set<Warehouse>();
    public DbSet<WarehouseReceipt> WarehouseReceipts => Set<WarehouseReceipt>();
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '21 Bảng Lõi trong UIForgeDbContext (v1.2.0 Auto-Schema)' : '21 Core Tables in UIForgeDbContext (v1.2.0 Auto-Schema)'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ['Projects & Pages', isVi ? 'Quản lý workspace, cây menu phân cấp, ScriptFile và Page.ScriptContent (Inline Feature Script Tầng 2).' : 'Workspaces, menu hierarchy, ScriptFile, and Page.ScriptContent (Tier 2 Inline Feature Script).'],
              ['UIComponents', isVi ? 'Lưu cây component JSON (PropsJson gồm showExp/disabledExp/scriptContent/dropdownColumns/options, StyleJson, EventsJson, DataBindingJson, ValidationJson, PermissionsJson).' : 'Component JSON tree (PropsJson including showExp/disabledExp/scriptContent/dropdownColumns/options, StyleJson, EventsJson, DataBindingJson, ValidationJson, PermissionsJson).'],
              ['Users, Roles, UserRoles', isVi ? 'Tài khoản PBKDF2-HMAC-SHA256, vai trò động và gán vai trò N-N.' : 'PBKDF2-HMAC-SHA256 users, dynamic roles, and N-N role assignments.'],
              ['FeaturePolicies & ComponentPolicies', isVi ? 'Ma trận phân quyền 13 cột cấp màn hình và 5 quyền cấp component/cột.' : '13-column Feature permission matrix and 5-permission Component/Column policies.'],
              ['RolePermissions', isVi ? 'Bảng phân quyền dự phòng cấp EntityName (hỗ trợ wildcard *).' : 'Entity-level fallback permission table with wildcard * support.'],
              ['MasterDatas', isVi ? 'Danh mục dùng chung phân cấp (Type / Code / Name / ParentId / TreePath) phục vụ Dynamic Select & cây tổ chức.' : 'Hierarchical shared lookup table (Type / Code / Name / ParentId / TreePath) for Dynamic Select & org trees.'],
              ['UserSettings & AuditLogs', isVi ? 'Lưu cá nhân hóa Theme/GridPolicy theo user và lịch sử thay đổi từng trường (CREATE / UPDATE / IMPORT / DELETE).' : 'Per-user Theme/GridPolicy persistence and field-level AuditLogs (CREATE / UPDATE / IMPORT / DELETE).'],
              ['McpApiKeys & PageRevisions', isVi ? 'Khóa API MCP băm SHA-256 (Scopes, Revoke) và lịch sử SnapshotJson cho Rollback 1-click & GitOps Import.' : 'SHA-256 hashed MCP API keys and full SnapshotJson backups for 1-click Rollback & GitOps Import.'],
              ['CoreSequences (v1.2.0)', isVi ? 'Bộ đếm sinh mã chứng từ nguyên tử theo mẫu (vd PO-{YYYY}{MM}-{SEQ:4}, reset Yearly/Monthly/Never).' : 'Atomic document auto-numbering sequences (e.g. PO-{YYYY}{MM}-{SEQ:4}, reset Yearly/Monthly/Never).'],
              ['ApprovalConfigs & ApprovalInstances (v1.2.0)', isVi ? 'Cấu hình và trạng thái quy trình phê duyệt đa cấp (Pending / Approved / Rejected) kèm ApprovalHistoryJson.' : 'Multi-step Approval workflow configs and live instances (Pending / Approved / Rejected) with full history.'],
              ['RecordComments & RecordSharePolicies (v1.2.0)', isVi ? 'Bình luận @mention gắn theo từng bản ghi và chia sẻ quyền đọc/ghi (Read / Write / Full) cấp bản ghi.' : 'Record-scoped @mention comments and granular record-level sharing (Read / Write / Full).'],
              ['UiDictionaryEntries & CoreWebhooks (v1.2.0)', isVi ? 'Từ điển đa ngôn ngữ runtime theo Locale và đăng ký Webhook bất đồng bộ kèm ký chữ ký HMAC-SHA256.' : 'Runtime multi-language i18n dictionary and async HMAC-SHA256 signed outgoing Webhooks.'],
            ].map(([name, desc]) => (
              <div key={name} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">{name}</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'backend-api':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Toàn bộ 18 Controller được tự động đăng ký qua AddUIForgeControllers() trong UIForge.Core v1.2.0:'
              : 'All 18 Controllers auto-registered via AddUIForgeControllers() in UIForge.Core v1.2.0:'}
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Controller</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">{isVi ? 'Chức năng chính' : 'Key Capabilities'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['AuthController', 'POST /api/auth/login', isVi ? 'Đăng nhập theo nhánh DB (branch), cấp JWT token.' : 'Multi-branch login issuing signed JWT tokens.'],
                  ['DynamicMetadataController', '/api/core/data/{entity}', isVi ? 'OData ($filter, $top, $skip, $orderby), Bulk Deactivate/Delete/Upsert, EF Aggregate, CSV/JSON Import (dryRun), Rebuild Tree Paths, Optimistic Concurrency (409), Audit Logs.' : 'OData, Bulk Deactivate/Delete/Upsert, EF Aggregate, CSV/JSON Import (dryRun), Rebuild Tree Paths, Concurrency (409), Audit Logs.'],
                  ['PagesController', '/api/pages', isVi ? 'CRUD trang, lưu cây component + ScriptContent, reorder, clone, toggle-active, GitOps export-bundle & import-bundle (kèm PageRevision backup).' : 'Page CRUD, component tree + ScriptContent, reorder, clone, GitOps export-bundle & import-bundle with automatic PageRevision backup.'],
                  ['McpGatewayController', 'POST /mcp', isVi ? 'Built-in MCP 2025-03-26 JSON-RPC 2.0 Server (11 Tools, 7 Resources, 41/41 Components, Living Handbook & Delta Auto-Sync).' : 'Built-in MCP 2025-03-26 JSON-RPC 2.0 Server (11 Tools, 7 Resources, 41/41 Components, Living Handbook & Delta Auto-Sync).'],
                  ['McpKeysController', '/api/core/mcp-keys', isVi ? 'Cấp phát, liệt kê và thu hồi (Revoke) Scoped MCP API Keys từ UIForge Studio.' : 'Create, list, and revoke Scoped MCP API Keys from UIForge Studio.'],
                  ['SequencesController (v1.2.0)', '/api/core/sequences', isVi ? 'Sinh mã tự động nguyên tử (POST /next) và quản trị quy tắc Sequence.' : 'Atomic auto-code generation (POST /next) and sequence rule administration.'],
                  ['ApprovalsController (v1.2.0)', '/api/core/approvals', isVi ? 'Cấu hình luồng duyệt đa cấp, gửi duyệt (/request), phê duyệt (/approve), từ chối (/reject) và hộp thư chờ duyệt (/pending).' : 'Multi-step approval configs, /request, /approve, /reject, and /pending inbox.'],
                  ['CommentsController (v1.2.0)', '/api/core/comments', isVi ? 'Bình luận theo bản ghi kèm tách tự động @mention & phát sự kiện.' : 'Record-scoped comments with @mention extraction.'],
                  ['RecordSharingController (v1.2.0)', '/api/core/shares', isVi ? 'Chia sẻ bản ghi (Read / Write / Full) theo User hoặc Role.' : 'Granular per-record sharing (Read / Write / Full) by User or Role.'],
                  ['DictionaryController (v1.2.0)', '/api/core/dictionary', isVi ? 'Từ điển đa ngôn ngữ runtime theo Locale (bulk upsert + đọc theo ngôn ngữ).' : 'Runtime multi-language i18n dictionary by locale.'],
                  ['WebhooksController (v1.2.0)', '/api/core/webhooks', isVi ? 'Đăng ký Webhook bất đồng bộ (.NET Channel), chống SSRF và ký HMAC-SHA256.' : 'Async .NET Channel outgoing Webhooks with SSRF protection & HMAC-SHA256 signing.'],
                  ['ProjectsController', '/api/projects', isVi ? 'Danh sách và khởi tạo Project workspace.' : 'List and initialize Project workspaces.'],
                  ['FeaturePoliciesController', '/api/core/feature-policies', isVi ? 'CRUD Roles, Users và ma trận 13 quyền FeaturePolicy.' : 'CRUD Roles, Users, and 13-permission FeaturePolicy matrix.'],
                  ['ComponentPoliciesController', '/api/core/component-policies', isVi ? 'Đồng bộ ma trận 5 quyền cấp Component/Cột + cache JSON.' : 'Sync 5-permission Component/Column matrix + JSON cache.'],
                  ['UserSettingsController', '/api/core/user-settings', isVi ? 'Lưu/đọc/reset cá nhân hóa Theme & GridPolicy theo user.' : 'Save/read/reset per-user Theme & GridPolicy settings.'],
                  ['FilesController', '/api/core/files', isVi ? 'Upload đa tệp + POST /base64 (strict binary image allowlist), chặn SVG/EXE, Range Download.' : 'Multi-file upload + POST /base64 (strict binary image allowlist), blocks SVG/EXE, Range Download.'],
                  ['ExcelExportController', '/api/core/export/excel', isVi ? 'Xuất .xlsx OpenXML chuẩn từ dữ liệu grid hoặc trực tiếp từ Entity DB.' : 'Zero-dependency OpenXML .xlsx export from grid data or DB Entity.'],
                  ['ReportsController', '/api/core/reports/pdf|docx', isVi ? 'Xuất PDF 1.4 (watermark, chữ ký), HTML Print View và điền mẫu Word .docx ({Key}).' : 'Zero-dependency PDF 1.4, HTML Print View, and Word .docx template merger.'],
                ].map(([ctrl, route, desc]) => (
                  <tr key={ctrl}>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{ctrl}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">{route}</td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )

    case 'backend-realtime-security':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">SignalR UIForgeHub (/hubs/uiforge)</h2>
          <CodeBlock
            language="text"
            title="Hub Methods & Broadcast Events (v1.2.0)"
            code={`Client -> Server:
  JoinFeatureGroup(featureCode) / LeaveFeatureGroup(featureCode)
  LockRecord(entityName, recordId, username) -> Task<bool> (auto-expire 30m)
  UnlockRecord(entityName, recordId) -> Task<bool>
  GetActiveLocks() -> Task<List<RecordLockInfo>>
  NotifyRecordUpdated(entityName, recordId, updatedBy)
  SendNotification(title, message, type)

Server -> Clients:
  RecordLocked | RecordUnlocked | RecordUpdated | ReceiveNotification
  PageForgedByAI { pageId, pageName, route, action, revisionNumber, actor, summary, timestamp }
  ThemeUpdatedByAI { themeConfig, actor, timestamp }`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">[RequireEntityPermission] & McpAuthService</h2>
          <p>
            {isVi
              ? 'Hệ thống kết hợp 2 lớp phòng vệ Fail-Closed: [RequireEntityPermission] bảo vệ toàn bộ REST API (hỗ trợ X-Preview-Role và Partial Edit Mode cấp từng trường), còn McpAuthService bảo vệ cổng POST /mcp bằng khóa băm SHA-256, kiểm tra thu hồi (IsRevoked), thời hạn (ExpiresAt) và từng scope cụ thể.'
              : 'Two Fail-Closed security layers protect your app: [RequireEntityPermission] guards all REST endpoints (with X-Preview-Role and field-level Partial Edit Mode), while McpAuthService guards POST /mcp using SHA-256 hashed keys, revocation checks, expiration, and granular scopes.'}
          </p>

          <Callout type="info" title="Zero-Dependency Core Services">
            {isVi
              ? 'McpComponentCatalog, McpCoreHandbook, McpAuthService, ExcelExportService (.xlsx), PdfReportService (%PDF-1.4), DocxReplacerService (.docx) và ScheduledMaintenanceService đều được viết thuần bằng .NET 8 BCL — 0 thư viện trả phí bên ngoài.'
              : 'McpComponentCatalog, McpCoreHandbook, McpAuthService, ExcelExportService (.xlsx), PdfReportService (%PDF-1.4), DocxReplacerService (.docx), and ScheduledMaintenanceService are built purely on .NET 8 BCL with zero paid dependencies.'}
          </Callout>
        </div>
      )

    case 'extending-docs':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge-Docs sử dụng kiến trúc Registry-Driven kết hợp rào chắn Cross-Stack Drift Guard giúp tài liệu, Monaco IDE và MCP Living Handbook luôn đồng bộ 100%:'
              : 'UIForge-Docs uses a Registry-Driven architecture paired with the Cross-Stack Drift Guard so Docs, Monaco IDE, and the MCP Living Handbook stay 100% synchronized:'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Luật Bắt buộc khi nâng cấp Core Engine (Single Source of Truth)' : '1. Mandatory Core Engine Sync Rule'}
          </h2>
          <Callout type="warning" title={isVi ? 'Luôn cập nhật đồng thời 2 Catalog khi thêm Engine mới' : 'Always Keep Both Catalogs Synchronized'}>
            {isVi
              ? 'Mỗi khi thêm hoặc nâng cấp hàm Core Engine trên Frontend, bắt buộc cập nhật CORE_ENGINE_API_CATALOG trong frontend/src/core/engines/coreEngineCatalog.ts (tự sinh .d.ts cho Monaco Web IDE) VÀ đồng bộ sang backend/UIForge.Core/Services/McpCoreHandbook.cs. Bài test xUnit McpLivingHandbookTests.AC04 sẽ tự động xác minh khớp 100%!'
              : 'Whenever you add or modify a Core Engine method, update CORE_ENGINE_API_CATALOG in frontend/src/core/engines/coreEngineCatalog.ts (auto-generating Monaco .d.ts IntelliSense) AND mirror it in backend/UIForge.Core/Services/McpCoreHandbook.cs. The xUnit Cross-Stack Drift Guard test verifies 100% parity!'}
          </Callout>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Nâng cấp phiên bản @kietvpt/uiforge-core trong Docs' : '2. Upgrading @kietvpt/uiforge-core in Docs'}
          </h2>
          <CodeBlock language="bash" code={`npm install @kietvpt/uiforge-core@1.2.0`} />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Thêm Component hoặc Trang Hướng dẫn mới' : '3. Adding New Components or Guide Pages'}
          </h2>
          <p>
            {isVi
              ? 'Thêm 1 ComponentDocEntry vào src/registry/components/*.ts để tự động cập nhật Sidebar, tìm kiếm Ctrl+K, bảng Props song ngữ VI/EN và Live Interactive Playground; hoặc đăng ký slug hướng dẫn mới vào src/registry/index.ts (GUIDE_PAGES).'
              : 'Add a ComponentDocEntry to src/registry/components/*.ts to auto-update Sidebar, Ctrl+K Search, bilingual Props Table, and Live Playground; or register a new guide slug in src/registry/index.ts (GUIDE_PAGES).'}
          </p>
        </div>
      )

    default:
      return null
  }
}
