# UIForge Docs (`v1.1.3`)

Cổng tài liệu chính thức song ngữ **Việt – Anh (`VI / EN`)** và **Live Component Playground** cho **UIForge** — nền tảng **Enterprise Low-Code & AI-Native Framework** trung lập nghiệp vụ (100% Domain-Agnostic).

## Điểm mới nổi bật trong phiên bản `v1.1.3`

- **4-Tier Inline UI Scripting & VS Code Monaco Web IDE**: Soạn thảo logic JS/`async-await` trực tiếp trong tab `<> SCRIPT` (Feature, Component, Grid Policy Column) với Lazy CDN Monaco Editor, tự sinh `ts:uiforge/core-sdk.d.ts` IntelliSense, Format (`Shift+Alt+F`), kéo giãn chiều cao & Fullscreen.
- **11 Nhóm Core Engines Runtime SDK (`uiforge.*`)**: `data`, `nav`, `permission`, `validate`, `cascade`, `realtime`, `export`, `report`, `theme`, `ui`, `api` đồng bộ 1-1 giữa Frontend, Monaco IDE và Backend MCP.
- **Built-in MCP Gateway (`POST /mcp` — MCP 2025-03-26)**: 11 MCP Tools, 7 MCP Resources, Scoped SHA-256 API Keys, 1-click Revision Rollback, SignalR `PageForgedByAI` Live Push.
- **Server-Driven Living Handbook & Delta Auto-Sync**: Đủ **23/23 Components**, mã băm tất định SHA-256 `catalogHash` giúp AI Agent tiết kiệm >90% token qua `uiforge_get_core_handbook(lastKnownHash)`, kèm rào chắn **Cross-Stack Drift Guard**.
- **Production CSS Cascade Shield & Data Binding Clarity**: Lớp unlayered `.uf-modal-grid-*` bảo vệ tuyệt đối 5 Studio Modals trên Tailwind v4 Host App + bảng CRUD `Static Options` minh bạch cho `Select`.

## Chạy Local

```bash
npm install
npm run dev   # http://localhost:5175
npm run build # tsc -b && vite build
```
