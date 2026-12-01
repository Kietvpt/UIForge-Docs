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
  Cpu,
  Database,
  Layout,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { DocsLayout } from '@/components/layout/DocsLayout'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { useI18n } from '@/i18n/LanguageContext'
import { ALL_COMPONENTS } from '@/registry'
import { seedDocsMockDatasets } from '@/registry/mockSeed'

export function HomePage() {
  const { ui, locale } = useI18n()
  const [installTab, setInstallTab] = useState<'frontend' | 'backend'>('frontend')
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
      label: locale === 'vi' ? 'GENERAL — FCL IMPORT (Live v1.0.3)' : 'GENERAL — FCL IMPORT (Live v1.0.3)',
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
        props: { label: 'Job No.', value: 'FCLI-260200033345', colSpan: 6, labelPosition: 'top', required: true },
        style: {},
        events: [],
      },
      {
        id: 'home_dt_1',
        type: 'DatePicker',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 2,
        props: { label: locale === 'vi' ? 'Ngày phát hành' : 'Issued Date', value: '25/01/2026', colSpan: 6, labelPosition: 'top' },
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
          label: locale === 'vi' ? 'Nhà Cung Cấp (Dropdown Đa Cột)' : 'Vendor (Multi-Column Dropdown)',
          reference: 'Vendor',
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
      label: locale === 'vi' ? 'Sản Lượng Lô Hàng 2026' : '2026 Shipment Throughput',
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
      {/* Hero Section — Clean Enterprise Editorial Layout */}
      <section className="relative border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b1120]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
              <Palette className="h-3.5 w-3.5" />
              {locale === 'vi'
                ? 'v1.0.3 · Enterprise Theme Engine, 4 Shell Layouts & Auto-Schema .NET 8'
                : 'v1.0.3 · Enterprise Theme Engine, 4 Shell Layouts & .NET 8 Auto-Schema'}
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
                to="/docs/theme-multishell"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300"
              >
                <Layout className="h-4 w-4" />
                {locale === 'vi' ? 'Theme & 4 Shell Layouts' : 'Theme & 4 Shell Layouts'}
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
              </div>
            </div>
            {installTab === 'frontend' ? (
              <CodeBlock
                language="bash"
                title="GitHub Packages (@kietvpt/uiforge-core v1.0.3)"
                code={`npm install @kietvpt/uiforge-core@1.0.3`}
              />
            ) : (
              <CodeBlock
                language="bash"
                title="NuGet (.NET 8 — UIForge.Core v1.0.3)"
                code={`dotnet add package UIForge.Core --version 1.0.3`}
              />
            )}
          </div>
        </div>
      </section>

      {/* Live Interactive ERP Showcase (100% Real v1.0.3 Components — Native Light & Dark) */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-[#0f172a]/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {ui.home.liveShowcaseTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {locale === 'vi'
                  ? 'Render trực tiếp từ lõi @kietvpt/uiforge-core v1.0.3 — thử đổi Mật độ, Bo góc & Vị trí nhãn ngay bên dưới.'
                  : 'Rendered directly from @kietvpt/uiforge-core v1.0.3 — try switching Density, Border Radius & Label Position live.'}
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
              <span className="font-semibold text-slate-500 dark:text-slate-400">Mật độ:</span>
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
                  {d === 'compact' ? 'Compact' : d === 'standard' ? 'Standard' : 'Thoáng'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Bo góc:</span>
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
                  {r === 'sharp' ? 'Vuông' : r === 'modern' ? 'Chuẩn' : 'Mềm'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Vị trí nhãn:</span>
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
                  {pos === 'left' ? 'Trái' : pos === 'top' ? 'Trên' : 'Dưới'}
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

      {/* 3 Core Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {ui.home.pillarsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
            to="/docs/backend-setup"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Server className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
              {ui.home.pillar2Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.pillar2Desc}
            </p>
          </Link>

          <Link
            to="/docs/theme-multishell"
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-amber-500/60 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
              {locale === 'vi' ? 'Dynamic Theme Engine & 4 Shell Layouts' : 'Dynamic Theme Engine & 4 Shell Layouts'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {locale === 'vi'
                ? 'Tùy biến Light/Dark, 4 kiểu thanh điều hướng, White-Label, mật độ, bo góc & vị trí nhãn 0ms qua CSS Variables.'
                : 'Customize Light/Dark, 4 navigation shells, White-Label branding, density, radius & label position at 0ms.'}
            </p>
          </Link>
        </div>

        {/* Quick stats bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-6 text-center dark:border-slate-800 dark:bg-[#111827] md:grid-cols-4">
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-blue-700 dark:text-blue-400">
              <Blocks className="h-5 w-5" /> 26
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">ERP UI Components</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
              <Cpu className="h-5 w-5" /> 15
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">Frontend Core Engines</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-slate-800 dark:text-slate-200">
              <Server className="h-5 w-5" /> 4 Shells
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">Sidebar • Top • Dual • Mix</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-amber-700 dark:text-amber-400">
              <Database className="h-5 w-5" /> Auto-Schema
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">PostgreSQL • SQL Server • SQLite</div>
          </div>
        </div>
      </section>
    </DocsLayout>
  )
}
