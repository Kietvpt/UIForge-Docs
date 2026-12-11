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
              ? 'UIForge Core tích hợp sẵn máy chủ chuẩn mở MCP (Model Context Protocol) ngay tại endpoint POST /mcp của Backend .NET 8. Thay vì để AI tự sửa mã nguồn rồi gây lỗi biên dịch, AI tương tác qua 21 công cụ chuẩn hóa có phân quyền chi tiết và tự động lưu lịch sử để hoàn tác bất cứ lúc nào.'
              : 'UIForge Core includes a native MCP (Model Context Protocol) server at POST /mcp on your .NET 8 backend. Rather than letting AI blindly edit source files, AI operates through 21 structured tools protected by granular scopes and automatic revision history.'}
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isVi ? '1. Kết nối bằng Khóa phân quyền (Scoped API Keys)' : '1. Connecting via Scoped API Keys'}
          </h2>
          <p>
            {isVi
              ? 'Tạo khóa ngay trong Studio → AI / MCP Gateway. Mỗi khóa chỉ được cấp đúng quyền cần thiết trong 7 mức: schema:read, pages:read, pages:write, theme:write, và 3 quyền mở rộng bảng động tách riêng (schema:create, schema:alter, schema:drop).'
              : 'Issue keys inside Studio → AI / MCP Gateway. Each key grants only the scopes you choose across 7 granular permissions: schema:read, pages:read, pages:write, theme:write, plus separate dynamic DDL scopes (schema:create, schema:alter, schema:drop).'}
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
            {isVi ? '2. Toàn bộ 21 Công cụ MCP (v2.0)' : '2. Complete 21 MCP Tools (v2.0)'}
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
                    {isVi ? 'Tra cứu & Tổng quan (4)' : 'Discovery & System Map (4)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_get_core_handbook, uiforge_get_component_catalog, uiforge_list_entities, uiforge_get_system_map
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
                    {isVi ? 'Kiểm soát & Hoàn tác an toàn (3)' : 'Drift Guard & Safe Rollback (3)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_list_revisions, uiforge_rollback_page, uiforge_detect_human_changes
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
                    {isVi ? 'Bản thiết kế Blueprint (3)' : 'Blueprint Management (3)'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400">
                    uiforge_push_blueprint, uiforge_get_blueprint, uiforge_list_blueprints
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">pages:read / pages:write</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Callout type="info" title={isVi ? 'Chống ghi đè chỉnh sửa của con người & Hoàn tác 1 chạm' : 'Human-Edit Protection & 1-Click Rollback'}>
            {isVi
              ? 'Mỗi lần AI thay đổi màn hình, Core tự chụp phiên bản (PageRevision) gom theo phiên làm việc. Quản trị viên có thể xem khác biệt (Diff), hoàn tác từng màn hình hoặc cả phiên chỉ bằng một nút bấm, và kiểm tra xem con người có vừa sửa tay trên Studio hay không trước khi AI cập nhật.'
              : 'Every AI edit snapshots a PageRevision grouped by session. Admins can inspect diffs, roll back a page or whole session in one click, and detect manual Studio edits before AI overwrites anything.'}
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
            {isVi ? '2. Cổng phê duyệt (Human Gates) & Bản đồ vận hành' : '2. Human Approval Gates & Operational Map'}
          </h2>
          <p>
            {isVi
              ? 'Mỗi bản thiết kế đi qua các cổng duyệt rõ ràng (Phân tích nghiệp vụ → Thiết kế dữ liệu/màn hình → Nghiệm thu). Sau khi vận hành, Bản đồ Hệ thống (System Map) phản ánh trực tiếp trạng thái thực tế của từng màn hình và bảng dữ liệu, đồng thời tự phát hiện nếu có thay đổi thủ công ngoài bản thiết kế ban đầu (Reverse Reconciliation).'
              : 'Blueprints advance through explicit approval gates (Analysis → Schema/UI Design → Verification). Once live, the System Map reflects the real operational state of every screen and database entity and flags manual changes for clean reconciliation.'}
          </p>
        </div>
      )

    default:
      return null
  }
}
