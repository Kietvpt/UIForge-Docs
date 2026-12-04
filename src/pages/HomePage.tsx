import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ComponentRenderer,
  useThemeEngine,
  type ComponentNode,
  type DensityType,
  type FormLabelPositionType,
  type RadiusType,
} from '@kietvpt/uiforge-core'
import {
  ArrowRight,
  Blocks,
  Bot,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { DocsLayout } from '@/components/layout/DocsLayout'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { useI18n } from '@/i18n/LanguageContext'
import { ALL_COMPONENTS } from '@/registry'
import { seedDocsMockDatasets } from '@/registry/mockSeed'

export function HomePage() {
  const { ui, locale } = useI18n()
  const [installTab, setInstallTab] = useState<'frontend' | 'backend' | 'mcp'>('frontend')
  const themeConfig = useThemeEngine((s: any) => s.config)
  const updateTheme = useThemeEngine((s: any) => s.updateTheme)

  useEffect(() => {
    seedDocsMockDatasets()
  }, [])

  const showcaseFormNode: ComponentNode = {
    id: 'home_showcase_section',
    type: 'Section',
    parentId: null,
    pageId: 'home_showcase',
    order: 1,
    props: {
      label: locale === 'vi' ? 'GENERAL — PHIẾU NHẬP KHO (Live v1.2.0)' : 'GENERAL — WAREHOUSE RECEIPT (Live v1.2.0)',
      collapsible: true,
      layoutMode: 'grid',
      gridConfig: { columns: 12, gap: '12px' },
    },
    style: {},
    events: [],
    children: [
      {
        id: 'home_txt_1',
        type: 'TextBox',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 1,
        props: { label: 'Doc No.', value: 'WHR-2026-000112', colSpan: 6, labelPosition: 'top', required: true },
        style: {},
        events: [],
      },
      {
        id: 'home_dt_1',
        type: 'DatePicker',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 2,
        props: { label: locale === 'vi' ? 'Ngày phát hành' : 'Issued Date', value: '03/12/2026', colSpan: 6, labelPosition: 'top' },
        style: {},
        events: [],
      },
      {
        id: 'home_sel_1',
        type: 'Select',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 3,
        props: {
          label: locale === 'vi' ? 'Nhà Cung Cấp (Dynamic OData Multi-Column)' : 'Vendor (Dynamic OData Multi-Column)',
          reference: 'Vendor',
          dataSource: 'Active eq true',
          formatData: '{code} — {name}',
          colSpan: 12,
          labelPosition: 'top',
          dropdownColumns: [
            { key: 'code', title: 'Code', width: '90px' },
            { key: 'name', title: 'Vendor', width: '200px' },
            { key: 'city', title: 'City', width: '110px' },
          ],
        },
        style: {},
        events: [],
      },
    ],
  }

  const showcaseChartNode: ComponentNode = {
    id: 'home_showcase_chart',
    type: 'Chart',
    parentId: null,
    pageId: 'home_showcase',
    order: 2,
    props: {
      label: locale === 'vi' ? 'Sản Lượng Vận Hành 2026' : '2026 Operational Throughput',
      subtitle: 'Pure SVG • Bar / Line / Donut',
      chartType: 'bar',
      data: [
        { label: 'Q1', value: 48 },
        { label: 'Q2', value: 72 },
        { label: 'Q3', value: 65 },
        { label: 'Q4', value: 98 },
      ],
    },
    style: { minHeight: '240px' },
    events: [],
  }

  return (
    <DocsLayout fullWidth>
      {/* Hero Section */}
      <section className="relative border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b1120]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              {ui.home.badge}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {ui.home.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              {ui.home.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/docs/introduction"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1e40af] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d4ed8]"
              >
                {ui.home.ctaStart}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/docs/inline-scripting"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300"
              >
                <Code2 className="h-4 w-4" />
                {locale === 'vi' ? 'Inline Scripting & Monaco IDE' : 'Inline Scripting & Monaco IDE'}
              </Link>
              <Link
                to="/docs/mcp-gateway"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                <Bot className="h-4 w-4" />
                {locale === 'vi' ? 'MCP Gateway & Living Handbook' : 'MCP Gateway & Living Handbook'}
              </Link>
              <Link
                to="/components/forge-table"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Blocks className="h-4 w-4" />
                {ui.home.ctaComponents}
              </Link>
            </div>
          </div>

          {/* Quick Install Card */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {ui.home.quickInstall}
              </span>
              <div className="flex gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setInstallTab('frontend')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    installTab === 'frontend'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Frontend (npm)
                </button>
                <button
                  type="button"
                  onClick={() => setInstallTab('backend')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    installTab === 'backend'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Backend (.NET 8)
                </button>
                <button
                  type="button"
                  onClick={() => setInstallTab('mcp')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    installTab === 'mcp'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  MCP AI Client
                </button>
              </div>
            </div>
            {installTab === 'frontend' && (
              <CodeBlock
                language="bash"
                title="GitHub Packages (@kietvpt/uiforge-core v1.2.0)"
                code={`npm install @kietvpt/uiforge-core@1.2.0`}
              />
            )}
            {installTab === 'backend' && (
              <CodeBlock
                language="bash"
                title="NuGet (.NET 8 — UIForge.Core v1.2.0)"
                code={`dotnet add package UIForge.Core --version 1.2.0`}
              />
            )}
            {installTab === 'mcp' && (
              <CodeBlock
                language="json"
                title="mcp_config.json (MCP 2025-03-26 Streamable HTTP)"
                code={`{
  "mcpServers": {
    "uiforge-core": {
      "url": "https://your-uiforge-app.com/mcp",
      "headers": { "Authorization": "Bearer uf_mcp_live_..." }
    }
  }
}`}
              />
            )}
          </div>
        </div>
      </section>

      {/* Live Interactive ERP Showcase */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-[#0f172a]/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {ui.home.liveShowcaseTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {locale === 'vi'
                  ? 'Render trực tiếp từ lõi @kietvpt/uiforge-core v1.2.0 — thử đổi Mật độ, Bo góc & Vị trí nhãn ngay bên dưới.'
                  : 'Rendered directly from @kietvpt/uiforge-core v1.2.0 — try switching Density, Border Radius & Label Position live.'}
              </p>
            </div>
            <Link
              to="/components/forge-textbox"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-600 dark:text-blue-400"
            >
              {locale === 'vi' ? `Xem toàn bộ ${ALL_COMPONENTS.length} Components` : `View all ${ALL_COMPONENTS.length} Components`}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Live Theme Mini-Controls */}
          <div className="mb-4 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">{locale === 'vi' ? 'Mật độ:' : 'Density:'}</span>
              {(['compact', 'standard', 'comfortable'] as DensityType[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => updateTheme({ density: d })}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    themeConfig.density === d
                      ? 'bg-[#1e40af] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {d === 'compact' ? 'Compact' : d === 'standard' ? 'Standard' : locale === 'vi' ? 'Thoáng' : 'Comfortable'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">{locale === 'vi' ? 'Bo góc:' : 'Radius:'}</span>
              {(['sharp', 'modern', 'soft'] as RadiusType[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => updateTheme({ radius: r })}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    themeConfig.radius === r
                      ? 'bg-[#1e40af] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {r === 'sharp' ? (locale === 'vi' ? 'Vuông' : 'Sharp') : r === 'modern' ? (locale === 'vi' ? 'Chuẩn' : 'Modern') : (locale === 'vi' ? 'Mềm' : 'Soft')}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">{locale === 'vi' ? 'Vị trí nhãn:' : 'Label:'}</span>
              {(['left', 'top', 'bottom'] as FormLabelPositionType[]).map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => updateTheme({ formLabelPosition: pos })}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    (themeConfig.formLabelPosition || 'top') === pos
                      ? 'bg-[#1e40af] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {pos === 'left' ? (locale === 'vi' ? 'Trái' : 'Left') : pos === 'top' ? (locale === 'vi' ? 'Trên' : 'Top') : (locale === 'vi' ? 'Dưới' : 'Bottom')}
                </button>
              ))}
            </div>
          </div>

          <div className="uf-workspace-area grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="playground-grid-bg rounded-xl border border-slate-200 p-5 shadow-xs dark:border-slate-800 lg:col-span-7">
              <ComponentRenderer node={showcaseFormNode} />
            </div>
            <div className="playground-grid-bg rounded-xl border border-slate-200 p-5 shadow-xs dark:border-slate-800 lg:col-span-5">
              <ComponentRenderer node={showcaseChartNode} />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {ui.home.pillarsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            to="/components/forge-table"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              {ui.home.pillar1Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.pillar1Desc}
            </p>
          </Link>

          <Link
            to="/docs/inline-scripting"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-violet-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
              <Code2 className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-400">
              {ui.home.pillar2Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.pillar2Desc}
            </p>
          </Link>

          <Link
            to="/docs/backend-setup"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Server className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
              {ui.home.pillar3Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.pillar3Desc}
            </p>
          </Link>

          <Link
            to="/docs/mcp-gateway"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-amber-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">
              <Bot className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
              {ui.home.pillar4Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.pillar4Desc}
            </p>
          </Link>
        </div>

        {/* Quick stats bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-6 text-center dark:border-slate-800 dark:bg-[#111827] md:grid-cols-4">
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-blue-700 dark:text-blue-400">
              <Blocks className="h-5 w-5" /> 44 / 41
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">Live Docs / MCP Components</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-violet-700 dark:text-violet-400">
              <Cpu className="h-5 w-5" /> 11 SDK
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">uiforge.* Core Engines + Monaco IDE</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
              <Bot className="h-5 w-5" /> 11 Tools
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">MCP 2025-03-26 • 7 Resources</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-amber-700 dark:text-amber-400">
              <Database className="h-5 w-5" /> 21 Tables
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">Auto-Schema PG • MSSQL • SQLite</div>
          </div>
        </div>
      </section>
    </DocsLayout>
  )
}
