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
              ? 'UIForge Core v2.3.3 tích hợp sẵn máy chủ chuẩn mở MCP (Model Context Protocol) ngay tại endpoint POST /mcp của Backend .NET 8 với 30 công cụ chuẩn hóa, khóa phân quyền chi tiết, Zero-Trust Hard Gates tại Server, Bộ não Phiên làm việc bền vững (Zero-Amnesia) và Hoàn tác 4 lớp chỉ bằng 1 chạm.'
              : 'UIForge Core v2.3.3 ships a native MCP (Model Context Protocol) server at POST /mcp on .NET 8 with 30 structured tools, granular scopes, Server-Side Zero-Trust Hard Gates, Persistent Session Brain (Zero-Amnesia resume), and 1-click 4-layer rollback.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Kết nối bằng Khóa phân quyền (Scoped API Keys)' : '1. Connecting via Scoped API Keys'}
          </h2>
          <p>
            {isVi
              ? 'Tạo khóa ngay trong Studio → AI / MCP Gateway. Mỗi khóa chỉ được cấp đúng quyền cần thiết trong 11 mức phân quyền chi tiết: schema:read, schema:create, schema:alter, schema:drop, pages:read, pages:write, theme:write, policies:write, data:read, server_scripts:read và server_scripts:write.'
              : 'Issue keys inside Studio → AI / MCP Gateway. Each key grants only the scopes you choose across 11 granular permissions: schema:read, schema:create, schema:alter, schema:drop, pages:read, pages:write, theme:write, policies:write, data:read, server_scripts:read, and server_scripts:write.'}
          </p>
          <CodeBlock
            language="json"
            title="mcp_config.json"
            code={`{
  "mcpServers": {
    "uiforge-core": {
      "url": "https://your-app-domain/mcp",
      "headers": {
        "Authorization": "Bearer uf_mcp_live_your_scoped_key"
      }
    }
  }
}`}
          />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Toàn bộ 30 Công cụ MCP (v2.3.3)' : '2. Complete 30 MCP Tools (v2.3.3)'}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
                <tr>
                  <th className="px-4 py-2.5">{isVi ? 'Nhóm công cụ' : 'Tool Group'}</th>
                  <th className="px-4 py-2.5">Tools</th>
                  <th className="px-4 py-2.5">{isVi ? 'Scope' : 'Scope'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Tra cứu, Tổng quan & Host Actions (5)' : 'Discovery, System Map & Host Actions (5)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_get_core_handbook, uiforge_get_component_catalog, uiforge_list_entities, uiforge_get_system_map, uiforge_list_host_actions
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">Auth / schema:read</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Dựng & Chỉnh sửa màn hình (6)' : 'Screen Building & Theme (6)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_list_pages, uiforge_get_page_schema, uiforge_validate_page_schema, uiforge_upsert_page, uiforge_patch_components, uiforge_configure_theme
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">pages:read / pages:write / theme:write</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Draft/Live Publish, Drift Guard & Rollback 4 lớp (5)' : 'Draft/Live Publish, Drift Guard & 4-Layer Rollback (5)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_list_revisions, uiforge_rollback_page, uiforge_detect_human_changes, uiforge_publish_session, uiforge_rollback_session
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">pages:read / pages:write</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Bảng nghiệp vụ động Runtime (5)' : 'Runtime Dynamic Entities (5)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_define_entity, uiforge_add_entity_fields, uiforge_alter_entity, uiforge_drop_entity, uiforge_seed_entity_data
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">schema:create / alter / drop</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Runtime Server-Side JS Sandbox (4)' : 'Runtime Server-Side JS Sandbox (4)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_list_server_scripts, uiforge_upsert_server_script, uiforge_test_server_script, uiforge_rollback_server_script
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">server_scripts:read / server_scripts:write</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Bản thiết kế Blueprint (3)' : 'Blueprint Management (3)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_push_blueprint, uiforge_get_blueprint, uiforge_list_blueprints
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">pages:read / pages:write</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {isVi ? 'Bộ não Phiên làm việc bền vững (2)' : 'Persistent Session Brain (2)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_resume_workspace, uiforge_checkpoint_work_session
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">Auth / pages:write</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Callout type="info" title={isVi ? 'Draft vs Live, Zero-Trust Hard Gates & Hoàn tác 4 lớp' : 'Draft vs Live, Zero-Trust Hard Gates & 4-Layer Rollback'}>
            {isVi
              ? 'Màn hình do AI tạo mặc định ở trạng thái Draft (ẩn khỏi người dùng cuối cho đến khi qua Gate 3 và chạy uiforge_publish_session). Khi bật UIForge:Governance:EnforceHardGates=true, máy chủ ép cứng thứ tự Gate 1 → Gate 2 → Gate 3, khóa hoàn toàn mọi lệnh dựng DB/Script/UI nếu chưa được duyệt, ẩn 100% 27 bảng Core khỏi MCP và cho phép hoàn tác đồng thời 4 lớp (UI + Inline Script + Server Script + Dynamic Entity) trong 1 chạm.'
              : 'AI-authored pages start in Draft mode (hidden from end users until Gate 3 passes and uiforge_publish_session executes). With UIForge:Governance:EnforceHardGates=true, the server strictly enforces Gate 1 → Gate 2 → Gate 3 order, blocks unapproved build calls, hides all 27 internal Core tables, and supports atomic 4-layer session rollback (UI + Inline Scripts + Server Scripts + Dynamic Entities).'}
          </Callout>
        </div>
      )

    case 'blueprint-system-map':
      return (
        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            {isVi
              ? 'Trước khi tạo bảng dữ liệu hay dựng hàng loạt màn hình, UIForge cung cấp Blueprint Studio để đội ngũ (và AI) thống nhất trước thiết kế bằng sơ đồ trực quan rồi mới triển khai.'
              : 'Before creating tables or building multiple screens, UIForge provides Blueprint Studio so teams (and AI) align on visual diagrams first and build only after approval.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Thiết kế trực quan trước khi dựng (Diagram-First)' : '1. Visual Design Before Building'}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>
              <strong>{isVi ? 'Sơ đồ dữ liệu (Interactive ERD):' : 'Interactive ERD:'}</strong>{' '}
              {isVi
                ? 'Xem rõ từng bảng, cột, khóa ngoại và quan hệ giữa các thực thể trước khi áp dụng xuống CSDL.'
                : 'Inspect tables, columns, and relationships visually before touching the database.'}
            </li>
            <li>
              <strong>{isVi ? 'Sơ đồ luồng màn hình & Quan hệ phụ thuộc:' : 'Screen Flows & Dependencies:'}</strong>{' '}
              {isVi
                ? 'Thấy rõ phân hệ nào phụ thuộc phân hệ nào (Constellation View) để tránh sửa một chỗ ảnh hưởng dây chuyền.'
                : 'Visualize cross-feature dependencies (Constellation View) to avoid unintended ripple effects.'}
            </li>
            <li>
              <strong>{isVi ? 'Xuất tài liệu HTML độc lập:' : 'Standalone HTML Export:'}</strong>{' '}
              {isVi
                ? 'Xuất toàn bộ bản thiết kế sang 1 file HTML duy nhất gửi cho khách hàng hoặc ban lãnh đạo xem và ký duyệt.'
                : 'Export any Blueprint or System Map as a self-contained HTML file for stakeholder sign-off.'}
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '2. Zero-Trust Hard Gates, Unified Code Review Drawer & Bộ 6 Agent (SOP v3.0)' : '2. Zero-Trust Hard Gates, Unified Code Review Drawer & 6-Agent Pack (SOP v3.0)'}
          </h2>
          <p>
            {isVi
              ? 'Mỗi bản thiết kế đi qua 3 cổng duyệt phân quyền tách biệt (Gate 1 BA → Gate 2 Tech Lead/Arch → Gate 3 Business/QA) được ép cứng ở tầng Server (trả 409 Conflict nếu nhảy cóc). Tại Bước 3, lập trình viên mở Unified Code Review Drawer ngay trên Studio để rà soát đồng thời cây UI, Inline Script và Server Script (Jint 4) trước khi Publish lên Live. Đóng/mở lại phiên sau nhiều giờ vẫn giữ nguyên ngữ cảnh nhờ CoreWorkSessions (uiforge_resume_workspace) và gói 6 Agent xuất khẩu (Aria, Atlas, Nexus, Vulcan, Ornn, Vera) có chữ ký toàn vẹn SHA-256.'
              : 'Blueprints advance through 3 role-separated approval gates (Gate 1 BA → Gate 2 Tech Lead/Arch → Gate 3 Business/QA) strictly enforced by the server (409 Conflict on bypass). Builders inspect UI trees, Inline Scripts, and Server Scripts side-by-side in the Unified Code Review Drawer before atomic publish. Multi-session continuity persists in CoreWorkSessions (uiforge_resume_workspace), while the exported 6-Agent Pack (Aria, Atlas, Nexus, Vulcan, Ornn, Vera) verifies integrity via SHA-256 manifests.'}
          </p>
        </div>
      )

    default:
      return null
  }
}
