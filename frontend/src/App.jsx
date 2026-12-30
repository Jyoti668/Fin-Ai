import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { FinanceProvider } from './context/FinanceContext'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Registration from './pages/Registration'
import Dashboard from './pages/Dashboard'
import Income from './pages/Income'
import Expense from './pages/Expense'
import Category from './pages/Category'
import Budget from './pages/Budget'
import Reports from './pages/Reports'
import AiAdvisor from './pages/AiAdvisor'
import AiChat from './pages/AiChat'
import EndSettings from './pages/EndSettings'

function App() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/registration" element={<Navigate to="/register" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/income" element={<Income />} />
            <Route path="/expenses" element={<Expense />} />
            <Route path="/expense" element={<Navigate to="/expenses" replace />} />
            <Route path="/categories" element={<Category />} />
            <Route path="/budgets" element={<Budget />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/ai-advisor" element={<AiAdvisor />} />
            <Route path="/ai-chat" element={<AiChat />} />
            <Route path="/settings" element={<EndSettings />} />
            <Route path="/end-settings" element={<Navigate to="/settings" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FinanceProvider>
    </ThemeProvider>
  )
}

export default App
