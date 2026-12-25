# UIForge Docs (`v2.3.2`)

Cổng tài liệu chính thức song ngữ **Việt – Anh (`VI / EN`)** và **Live Component Playground** cho **UIForge Core `v2.3.2`** — nền tảng **Enterprise Low-Code & AI-Native Framework** trung lập nghiệp vụ (100% Domain-Agnostic).

## Điểm mới nổi bật trong phiên bản `v2.3.2`

- **Multi-DB Support Chính Thức:** Hỗ trợ đầy đủ **PostgreSQL (`TIMESTAMPTZ`/`BIGINT`), Microsoft SQL Server, và SQLite** với Auto-Schema Bootstrap (`UseUIForgeAutoSchemaAsync`).
- **44 Enterprise Components & `@uiforge-sdk/core` Multi-Entrypoint:** Tách sạch `@uiforge-sdk/core/runtime`, `@uiforge-sdk/core/studio`, `@uiforge-sdk/core/style.css` (cô lập CSS `.uiforge-app-root`, 3-tier `ForgeErrorBoundary`, Air-Gapped Monaco 3s fallback).
- **11 Nhóm Core Engines Runtime SDK (`uiforge.*`):** `data`, `nav`, `permission`, `validate`, `cascade`, `realtime`, `export`, `report`, `theme`, `ui`, `api`.
- **Built-in Zero-Trust MCP Gateway (`POST /mcp` — MCP 2025-03-26):** **30 MCP Tools**, **11 Granular Scopes** (`server_scripts:read/write`, `schema:*`, `pages:*`, `data:read`, `policies:write`, `theme:write`), Fail-Closed Hard Gates (`Gate 1 → Gate 2 → Gate 3`), Draft/Live Publish, Persistent Session Brain và **Atomic 4-Layer Rollback**.
- **Runtime Server-Side JS Sandbox (Jint 4) & AES-256-GCM Secrets Vault:** Viết logic Backend không cần biên dịch lại, chạy Dry-Run tự Rollback, phê duyệt Four-Eyes trên Production.

## Chạy Local

```bash
npm install
npm run dev   # http://localhost:5175
npm run build # tsc -b && vite build
```
