
import { HashRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { GamificationProvider } from './contexts/GamificationContext'

export default function App() {
  return (
    <HashRouter>
      <GamificationProvider>
        <AppRoutes />
      </GamificationProvider>
    </HashRouter>
  )
}
