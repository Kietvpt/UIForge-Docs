import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ForgeConfirmDialog, ForgeSpinner } from '@kietvpt/uiforge-core/runtime'
import { ThemeProvider } from '@/context/ThemeContext'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { HomePage } from '@/pages/HomePage'
import { GuidePage } from '@/pages/GuidePage'
import { ComponentDetailPage } from '@/pages/ComponentDetailPage'

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Legacy v1.2 slug redirects -> clean v2.0 slugs (zero 404s) */}
            <Route path="/docs/installation" element={<Navigate to="/docs/quick-start" replace />} />
            <Route path="/docs/theme-multishell" element={<Navigate to="/docs/architecture" replace />} />
            <Route path="/docs/inline-scripting" element={<Navigate to="/docs/business-logic" replace />} />
            <Route path="/docs/event-runner-bl" element={<Navigate to="/docs/business-logic" replace />} />
            <Route path="/docs/data-engine" element={<Navigate to="/docs/core-engines-sdk" replace />} />
            <Route path="/docs/validation-cascading" element={<Navigate to="/docs/core-engines-sdk" replace />} />
            <Route path="/docs/navigation-realtime-resilience" element={<Navigate to="/docs/core-engines-sdk" replace />} />
            <Route path="/docs/permission-rbac" element={<Navigate to="/docs/security-rbac" replace />} />
            <Route path="/docs/backend-entities" element={<Navigate to="/docs/backend-data-api" replace />} />
            <Route path="/docs/backend-api" element={<Navigate to="/docs/backend-data-api" replace />} />
            <Route path="/docs/backend-realtime-security" element={<Navigate to="/docs/backend-data-api" replace />} />
            <Route path="/docs/mcp-living-handbook" element={<Navigate to="/docs/blueprint-system-map" replace />} />
            <Route path="/docs/extending-docs" element={<Navigate to="/docs/introduction" replace />} />
            <Route path="/docs/:slug" element={<GuidePage />} />
            <Route path="/components/:slug" element={<ComponentDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ForgeConfirmDialog />
          <ForgeSpinner />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
