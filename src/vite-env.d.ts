/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react'
  const MDXContent: ComponentType<{ components?: Record<string, ComponentType<any>> }>
  export default MDXContent
}

declare module '@kietvpt/uiforge-core/runtime' {
  export * from '@kietvpt/uiforge-core'
}

declare module '@kietvpt/uiforge-core' {
  import type { ComponentType, ReactNode } from 'react'

  export interface ComponentNode {
    id: string
    type: string
    parentId: string | null
    pageId: string
    order: number
    props: Record<string, any>
    style: Record<string, any>
    events: any[]
    children?: ComponentNode[]
    dataBinding?: Record<string, any>
    validation?: Record<string, any>
    permissions?: Record<string, any>
  }

  export const ComponentRenderer: ComponentType<any>
  export const EnterpriseSelect: ComponentType<any>
  export const EnterpriseDatePicker: ComponentType<any>
  export const ForgeFormContainer: ComponentType<any>
  export const ForgeAdvancedGrid: ComponentType<any>
  export const ForgeTabs: ComponentType<any>
  export const ForgeTabStack: ComponentType<any>
  export const ForgeSearchModal: ComponentType<any>
  export const ForgeConfirmDialog: ComponentType<any>
  export const ForgeSpinner: ComponentType<any>
  export const ForgeExportModal: ComponentType<any>
  export const UIForgeApp: ComponentType<any>
  export const PermissionGuard: ComponentType<{ node: ComponentNode; children: ReactNode; isEditing?: boolean }>
  export type DensityType = 'compact' | 'standard' | 'comfortable'
  export type RadiusType = 'sharp' | 'modern' | 'soft'
  export type FormLabelPositionType = 'default' | 'left' | 'top' | 'bottom'
  export type ShellLayoutType = 'sidebar-left' | 'top-nav' | 'dual-rail' | 'mix-header'
  export type SidebarThemeType = 'dark' | 'light' | 'tinted'
  export const useDataEngine: any
  export const usePermissionEngine: any
  export const useNavigationEngine: any
  export const useRealtimeEngine: any
  export const useThemeEngine: any
  export const setDefaultTheme: (theme: Record<string, any>) => void
  export const setApiBaseUrl: (url: string) => void
}
