import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ComponentRenderer,
  useThemeEngine,
  type ComponentNode,
  type DensityType,
  type FormLabelPositionType,
  type RadiusType,
} from '@kietvpt/uiforge-core/runtime'
import {
  ArrowRight,
  Blocks,
  Bot,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { DocsLayout } from '@/components/layout/DocsLayout'
import { useI18n } from '@/i18n/LanguageContext'
import { ALL_COMPONENTS } from '@/registry'
import { seedDocsMockDatasets } from '@/registry/mockSeed'

export function HomePage() {
  const { ui, locale } = useI18n()
  const isVi = locale === 'vi'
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
      label: isVi ? 'THÔNG TIN PHIẾU ĐẶT HÀNG' : 'PURCHASE ORDER DETAILS',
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
        props: {
          label: isVi ? 'Số chứng từ' : 'Document No.',
          value: 'PO-2026-000112',
          colSpan: 6,
          labelPosition: 'top',
          required: true,
        },
        style: {},
        events: [],
      },
      {
        id: 'home_dt_1',
        type: 'DatePicker',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 2,
        props: {
          label: isVi ? 'Ngày lập phiếu' : 'Order Date',
          value: '11/12/2026',
          colSpan: 6,
          labelPosition: 'top',
        },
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
          label: isVi ? 'Nhà cung cấp (Chọn nhiều cột)' : 'Vendor (Multi-Column Lookup)',
          reference: 'Vendor',
          formatData: '{code} — {name}',
          colSpan: 8,
          labelPosition: 'top',
          dropdownColumns: [
            { key: 'code', title: isVi ? 'Mã' : 'Code', width: '90px' },
            { key: 'name', title: isVi ? 'Đối tác' : 'Vendor', width: '210px' },
            { key: 'city', title: isVi ? 'Thành phố' : 'City', width: '110px' },
          ],
        },
        style: {},
        events: [],
      },
      {
        id: 'home_num_1',
        type: 'Number',
        parentId: 'home_showcase_section',
        pageId: 'home_showcase',
        order: 4,
        props: {
          label: isVi ? 'Tổng giá trị (VNĐ)' : 'Total Amount',
          value: 48500000,
          precision: 0,
          thousandsSeparator: true,
          colSpan: 4,
          labelPosition: 'top',
        },
        style: {},
        events: [],
      },
    ],
  }

  const featuredComponents = [
    {
      slug: 'forge-table',
      title: 'ForgeTable',
      desc: isVi
        ? 'Bảng dữ liệu ERP: sửa trực tiếp trên ô, ghim cột, gom nhóm, phím tắt F1–F6 & xuất Excel.'
        : 'ERP DataGrid: inline editing, frozen columns, grouping, F1–F6 shortcuts & Excel export.',
    },
    {
      slug: 'forge-select',
      title: 'ForgeSelect',
      desc: isVi
        ? 'Dropdown nhiều cột nối trực tiếp dữ liệu DB, tìm kiếm nhanh & tự động điền trường liên quan.'
        : 'Multi-column DB lookup dropdown with search filtering and auto-populate support.',
    },
    {
      slug: 'forge-advanced-filter',
      title: 'ForgeAdvancedFilter',
      desc: isVi
        ? 'Bộ lọc đa điều kiện trực quan tự động sinh truy vấn chuẩn gửi xuống máy chủ.'
        : 'Visual multi-condition filter builder generating standard server queries.',
    },
    {
      slug: 'forge-barcode',
      title: 'ForgeBarcode',
      desc: isVi
        ? 'Kết xuất mã vạch Code128 và QR Code dạng SVG sắc nét sẵn sàng in tem nhãn.'
        : 'Client-side crisp SVG Code128 and QR Code renderer ready for printing.',
    },
    {
      slug: 'forge-date-range',
      title: 'ForgeDateRangePicker',
      desc: isVi
        ? 'Chọn nhanh khoảng ngày theo kỳ báo cáo (Hôm nay, Tuần này, Tháng này, Quý này).'
        : 'Date range selector with built-in business reporting presets.',
    },
    {
      slug: 'forge-audit-timeline',
      title: 'ForgeAuditTimeline',
      desc: isVi
        ? 'Theo dõi lịch sử thao tác, người duyệt và lý do thay đổi gắn trực tiếp theo chứng từ.'
        : 'Record-level timeline tracking actors, approvals, and reasons of change.',
    },
  ]

  return (
    <DocsLayout fullWidth>
      {/* Hero Section — Clear, Grounded, Value-First */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white dark:border-slate-800 dark:from-[#0e172a] dark:via-[#0b1120] dark:to-[#0b1120]">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-20 lg:px-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
            <span>{ui.home.badge}</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.15]">
            <span className="block">{ui.home.titleLine1}</span>
            <span className="mt-1 block text-[#1e40af] dark:text-blue-400">
              {ui.home.titleLine2}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {ui.home.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/docs/introduction"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1e40af] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              <span>{ui.home.ctaStart}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/docs/components-overview"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500"
            >
              <Blocks className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>{ui.home.ctaComponents}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Pillars (4 Practical Values) */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {ui.home.pillarsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              icon: Blocks,
              color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/15',
              title: ui.home.pillar1Title,
              desc: ui.home.pillar1Desc,
              to: '/docs/components-overview',
            },
            {
              icon: Layers,
              color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15',
              title: ui.home.pillar2Title,
              desc: ui.home.pillar2Desc,
              to: '/docs/architecture',
            },
            {
              icon: ShieldCheck,
              color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/15',
              title: ui.home.pillar3Title,
              desc: ui.home.pillar3Desc,
              to: '/docs/security-rbac',
            },
            {
              icon: Bot,
              color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/15',
              title: ui.home.pillar4Title,
              desc: ui.home.pillar4Desc,
              to: '/docs/mcp-gateway',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-400/70 hover:shadow-sm dark:border-slate-800 dark:bg-[#0d1117]"
              >
                <div className={`mb-3 inline-flex rounded-xl p-2.5 ${item.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Live Interactive Form Showcase */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {ui.home.liveShowcaseTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {ui.home.liveShowcaseDesc}
              </p>
            </div>
            <Link
              to="/components/forge-table"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400 shrink-0"
            >
              <span>{isVi ? 'Thử DataGrid trực tiếp' : 'Try DataGrid live'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0d1117]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {isVi ? 'Thử đổi giao diện động:' : 'Live Theme Controls:'}
                </span>

                <div className="flex items-center gap-1">
                  {(['compact', 'standard', 'comfortable'] as DensityType[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => updateTheme({ density: d })}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                        themeConfig.density === d
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {d === 'compact' ? 'Compact' : d === 'standard' ? 'Standard' : isVi ? 'Thoáng' : 'Comfortable'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {(['sharp', 'modern', 'soft'] as RadiusType[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => updateTheme({ radius: r })}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                        themeConfig.radius === r
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {r === 'sharp' ? (isVi ? 'Vuông' : 'Sharp') : r === 'modern' ? (isVi ? 'Chuẩn' : 'Modern') : isVi ? 'Mềm' : 'Soft'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {(['left', 'top'] as FormLabelPositionType[]).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => updateTheme({ formLabelPosition: pos })}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                        (themeConfig.formLabelPosition || 'left') === pos
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {pos === 'left' ? (isVi ? 'Nhãn trái' : 'Label Left') : isVi ? 'Nhãn trên' : 'Label Top'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="uf-workspace-area playground-grid-bg p-6">
              <ComponentRenderer node={showcaseFormNode} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Components Preview */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {isVi ? 'Một số thành phần nổi bật' : 'Featured Components'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isVi
                ? `Mỗi thành phần trong thư viện (${ALL_COMPONENTS.length} trang) đều có mô tả tác dụng thực tế và khung dùng thử trực tiếp.`
                : `Every component (${ALL_COMPONENTS.length} entries) includes practical use cases and a live interactive playground.`}
            </p>
          </div>
          <Link
            to="/docs/components-overview"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            <span>{isVi ? 'Xem toàn bộ danh mục' : 'Browse full directory'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredComponents.map((fc) => (
            <Link
              key={fc.slug}
              to={`/components/${fc.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-400 dark:border-slate-800 dark:bg-[#0d1117]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-blue-700 dark:text-blue-400">
                  {fc.title}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {fc.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </DocsLayout>
  )
}
