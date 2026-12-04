import type { ReactNode } from 'react'
import type { Locale } from '@/i18n/translations'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { Callout } from '@/components/docs/Callout'

export function renderMcpGuide(slug: string, locale: Locale): ReactNode | null {
  const isVi = locale === 'vi'

  switch (slug) {
    case 'mcp-gateway':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge Core tích hợp sẵn một Model Context Protocol Server chuẩn mở (MCP 2025-03-26 · Streamable HTTP · JSON-RPC 2.0) ngay tại endpoint POST /mcp của ứng dụng Backend .NET 8. Bất kỳ AI Agent nào (Ornn trên Aevum OS, Antigravity, Claude Desktop, Cursor) đều có thể đọc lược đồ Database thật, tạo hoặc vá giao diện 12 cột, viết Inline UI Script, cấu hình Theme và đẩy cập nhật trực tiếp lên trình duyệt qua SignalR mà không cần sửa tay mã nguồn.'
              : 'UIForge Core embeds a native Model Context Protocol Server (MCP 2025-03-26 · Streamable HTTP · JSON-RPC 2.0) directly at POST /mcp on your .NET 8 Backend. Any AI Client (Ornn on Aevum OS, Antigravity, Claude Desktop, Cursor) can inspect live EF Core entities, forge or surgically patch 12-column screens, persist Inline UI Scripts, configure Themes, and broadcast live updates via SignalR.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Kết nối MCP Client & Bảo mật Fail-Closed Scoped API Keys' : '1. Connecting MCP Clients & Fail-Closed Scoped API Keys'}
          </h2>
          <p>
            {isVi
              ? 'Tạo khóa API ngay trong UIForge Studio → MCP Gateway Modal (hoặc gọi POST /api/core/mcp-keys). Mỗi khóa có tiền tố uf_mcp_live_..., chỉ hiển thị 1 lần duy nhất, lưu băm SHA-256 trong bảng McpApiKeys và kiểm soát chặt theo 4 quyền: schema:read, pages:read, pages:write, theme:write.'
              : 'Issue keys from UIForge Studio → MCP Gateway Modal (or POST /api/core/mcp-keys). Keys use the uf_mcp_live_... prefix, are shown once, stored as SHA-256 hashes in McpApiKeys, and enforce 4 granular scopes: schema:read, pages:read, pages:write, and theme:write.'}
          </p>
          <CodeBlock
            language="json"
            title="mcp_config.json (Aevum OS / Antigravity / Cursor / Claude Desktop)"
            code={`{
  "mcpServers": {
    "uiforge-core": {
      "url": "https://your-uiforge-app.com/mcp",
      "headers": {
        "Authorization": "Bearer uf_mcp_live_your_scoped_key_here"
      }
    }
  }
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Toàn bộ 11 MCP Tools Chính Thức (v1.2.0)' : '2. Complete 11 Official MCP Tools (v1.2.0)'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Tool Name</th>
                  <th className="px-4 py-3">Scope</th>
                  <th className="px-4 py-3">{isVi ? 'Chức năng' : 'Purpose'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['uiforge_get_core_handbook', 'Auth Key', isVi ? 'Living Handbook với Delta Auto-Sync qua lastKnownHash (SHA-256). Tiết kiệm >90% token khi Core chưa đổi.' : 'Server-Driven Living Handbook with SHA-256 lastKnownHash Delta Auto-Sync (>90% token savings when up to date).'],
                  ['uiforge_get_component_catalog', 'Auth Key', isVi ? 'Trả về danh mục đầy đủ 41/41 Components, quy ước đặt tên & mẫu Master-Detail 12 cột.' : 'Returns the complete 41/41 Component catalog, naming conventions, and a 12-column Master-Detail sample.'],
                  ['uiforge_list_entities', 'schema:read', isVi ? 'Phản chiếu trực tiếp toàn bộ bảng & cột EF Core thật của ứng dụng Host.' : 'Reflects live EF Core tables and columns registered in the host UIForgeDbContext.'],
                  ['uiforge_list_pages', 'pages:read', isVi ? 'Liệt kê toàn bộ cây menu & màn hình hiện có (id, code, name, route, parentId, entityName).' : 'Lists all feature pages and menu hierarchy (id, code, name, route, parentId, entityName).'],
                  ['uiforge_get_page_schema', 'pages:read', isVi ? 'Đọc toàn bộ cây ComponentNode JSON + Page.scriptContent + scriptFile theo pageId hoặc route.' : 'Reads full ComponentNode JSON tree + Page.scriptContent + scriptFile by pageId or route.'],
                  ['uiforge_validate_page_schema', 'Auth Key', isVi ? 'Kiểm định dry-run cây ComponentNode (loại hợp lệ, trùng ID, colSpan, cảnh báo Data Binding Select).' : 'Dry-run validator checking component types, duplicate IDs, colSpan, nesting depth, and Select data-binding guardrails.'],
                  ['uiforge_upsert_page', 'pages:write', isVi ? 'Tạo mới hoặc cập nhật trang kèm scriptContent, tự lưu Revision Snapshot và phát SignalR PageForgedByAI.' : 'Creates or updates a page including scriptContent, records a rollback PageRevision, and broadcasts SignalR PageForgedByAI.'],
                  ['uiforge_patch_components', 'pages:write', isVi ? 'Vá phẫu thuật tiết kiệm token (add / update / delete từng nodeId cụ thể) trên trang đang có.' : 'Token-efficient surgical patching (add / update / delete specific nodeIds) on an existing page.'],
                  ['uiforge_configure_theme', 'theme:write', isVi ? 'Cập nhật cấu hình Theme Engine toàn cục (mode, shellLayout, primaryColor, branding) thời gian thực.' : 'Updates global Theme Engine configuration (mode, shellLayout, primaryColor, branding) live.'],
                  ['uiforge_list_revisions', 'pages:read', isVi ? 'Xem lịch sử các bản chụp (PageRevision) do AI hoặc Người tạo để kiểm toán.' : 'Lists historical PageRevision snapshots created by AI agents or Studio developers.'],
                  ['uiforge_rollback_page', 'pages:write', isVi ? 'Khôi phục 1-click toàn bộ cây component & scriptContent của trang về một Revision trước đó.' : '1-click restores a page ComponentNode tree and scriptContent to a prior PageRevision.'],
                ].map(([tool, scope, desc]) => (
                  <tr key={tool}>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{tool}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">{scope}</td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Cấu hình Nginx Reverse Proxy cho Production (/mcp)' : '3. Production Nginx Reverse Proxy (/mcp)'}
          </h2>
          <CodeBlock
            language="nginx"
            title="nginx.conf"
            code={`location /mcp {
    proxy_pass http://backend:5048;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_read_timeout 300s;
}`}
          />

          <Callout type="tip" title={isVi ? 'Quy trình rèn màn hình chuẩn Zero-Hallucination' : 'Zero-Hallucination AI Forging Workflow'}>
            {isVi
              ? '1) Gọi uiforge_get_core_handbook(lastKnownHash) để đồng bộ tri thức → 2) Gọi uiforge_list_entities & uiforge_list_pages → 3) Chạy dry-run uiforge_validate_page_schema → 4) Gọi uiforge_upsert_page (hoặc uiforge_patch_components). Nếu có sai sót, gọi uiforge_rollback_page để hoàn tác tức thì.'
              : '1) Call uiforge_get_core_handbook(lastKnownHash) → 2) Call uiforge_list_entities & uiforge_list_pages → 3) Dry-run uiforge_validate_page_schema → 4) Commit via uiforge_upsert_page or uiforge_patch_components. Roll back instantly with uiforge_rollback_page if needed.'}
          </Callout>
        </div>
      )

    case 'mcp-living-handbook':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'UIForge Core (v1.2.0) biến chính MCP Server thành Nguồn Sự Thật Sống (Server-Driven Living Handbook). Thay vì để các AI Agent nhớ kiến thức cũ kỹ trong prompt tĩnh, mọi phiên làm việc đều bắt đầu bằng một cú bắt tay Delta Auto-Sync siêu nhẹ qua mã băm SHA-256.'
              : 'UIForge Core (v1.2.0) turns the MCP Server into a Server-Driven Living Handbook. Instead of relying on stale static prompts, AI Agents perform a lightweight SHA-256 Delta Auto-Sync handshake at session start.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Toàn bộ 7 MCP Resources Chính Thức' : '1. All 7 Official MCP Resources'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-3">Resource URI</th>
                  <th className="px-4 py-3">MIME</th>
                  <th className="px-4 py-3">{isVi ? 'Nội dung' : 'Contents'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['uiforge://meta/version', 'application/json', isVi ? 'Phiên bản Core (1.2.0), số lượng Component (41) & Engine Groups (11), danh mục resources, changelogHighlights và SHA-256 catalogHash.' : 'Core version (1.2.0), componentCount (41), engineGroupCount (11), resource index, changelogHighlights & deterministic SHA-256 catalogHash.'],
                  ['uiforge://catalog/components', 'application/json', isVi ? 'Đủ 41/41 Component hợp lệ (gồm MultiSelect, DateRange, AdvancedFilter, RichTextEditor, Barcode, PdfViewer, Drawer, AuditTimeline, CommentThread, NotificationCenter...) kèm supportsDataBinding & supportsScript.' : 'Complete 41/41 valid component types with category, description, keyProps, supportsDataBinding, supportsScript & Master-Detail template.'],
                  ['uiforge://catalog/engines-api', 'application/json', isVi ? 'Đầy đủ 11 nhóm Core Engines SDK (uiforge.data..uiforge.api) đồng bộ 1-1 với Frontend coreEngineCatalog.ts.' : 'All 11 uiforge.* Core Engine SDK groups synced 1-to-1 with Frontend coreEngineCatalog.ts.'],
                  ['uiforge://schema/entities', 'application/json', isVi ? 'Danh sách bảng & cột EF Core thực tế của Host App (yêu cầu scope schema:read).' : 'Reflected EF Core tables and columns of the Host App (requires schema:read).'],
                  ['uiforge://guide/erp-layout-rules', 'text/markdown', isVi ? 'Chuẩn lưới 12 cột ERP, Action Bar, TabStack và quy tắc rèn giao diện cho Agent Ornn.' : '12-column ERP grid rules, Action Bar, TabStack, and forging conventions for Agent Ornn.'],
                  ['uiforge://guide/data-binding-odata', 'text/markdown', isVi ? 'Tháp ưu tiên Data Binding: Dynamic Entity → MasterData → Static Options (enum nhỏ).' : 'Data Binding priority hierarchy: Dynamic Entity → MasterData → Static Options (small enums only).'],
                  ['uiforge://guide/inline-scripting', 'text/markdown', isVi ? 'Hướng dẫn 4-Tier Inline Scripting, 3 cú pháp JS, uiforge.* SDK & lưu scriptContent qua MCP.' : '4-Tier Inline Scripting guide, 3 JS syntaxes, uiforge.* SDK, and MCP scriptContent persistence.'],
                ].map(([uri, mime, desc]) => (
                  <tr key={uri}>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">{uri}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-slate-500">{mime}</td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Giao thức Delta Auto-Sync (Tiết kiệm >90% Token)' : '2. Delta Auto-Sync Protocol (>90% Token Savings)'}
          </h2>
          <CodeBlock
            language="json"
            title="POST /mcp — uiforge_get_core_handbook"
            code={`// Request từ Agent (truyền lastKnownHash lưu ở phiên trước):
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "uiforge_get_core_handbook",
    "arguments": {
      "section": "all",
      "lastKnownHash": "a1b2c3...64_hex_chars"
    }
  }
}

// Response khi Core CHƯA thay đổi (< 250 bytes, tiết kiệm >90% token):
{
  "upToDate": true,
  "coreVersion": "1.2.0",
  "catalogHash": "a1b2c3...64_hex_chars",
  "message": "Agent knowledge is already synchronized with current UIForge Core."
}

// Response khi Core VỪA nâng cấp -> trả về upToDate: false + changelogHighlights + handbook mới nhất!`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '3. Cross-Stack Drift Guard & Đồng bộ Gói Agent Đa Workspace' : '3. Cross-Stack Drift Guard & Multi-Workspace Agent Pack'}
          </h2>
          <p>
            {isVi
              ? 'Bài kiểm thử xUnit McpLivingHandbookTests.AC04 đọc trực tiếp file frontend/src/core/engines/coreEngineCatalog.ts và đối chiếu 1-1 với uiforge://catalog/engines-api phía Backend. Nếu bất kỳ ai bổ sung Core Engine mới mà quên cập nhật một trong hai đầu, CI/CD sẽ lập tức chặn lỗi lệch chuẩn.'
              : 'The xUnit test McpLivingHandbookTests.AC04 directly parses frontend/src/core/engines/coreEngineCatalog.ts and verifies a 1-to-1 match against backend uiforge://catalog/engines-api, preventing cross-stack documentation drift in CI/CD.'}
          </p>
          <CodeBlock
            language="powershell"
            title="Đồng bộ Ornn & Nexus Persona/Skills sang dự án khách hàng (giữ nguyên memory cục bộ)"
            code={`powershell -ExecutionPolicy Bypass -File .\\scripts\\export-agent-pack.ps1 -TargetWorkspace "D:\\I2FLabs\\Quan Ly Kho"`}
          />

          <Callout type="info" title={isVi ? 'An toàn dữ liệu cục bộ khi đồng bộ Agent' : 'Workspace-Safe Agent Sync'}>
            {isVi
              ? 'Script export-agent-pack.ps1 chỉ đồng bộ persona.json, thư mục skills/** và khởi tạo knowledge/core_sync_state.json; tuyệt đối KHÔNG ghi đè memory.md hay decisions.jsonl đặc thù của từng dự án khách hàng.'
              : 'export-agent-pack.ps1 syncs persona.json, skills/**, and initializes knowledge/core_sync_state.json while strictly preserving workspace-local memory.md and decisions.jsonl.'}
          </Callout>
        </div>
      )

    default:
      return null
  }
}
