import AppRoutes from "@/routes/AppRoutes"
import { GlobalLoader } from "@/components/common/GlobalLoader"

function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <GlobalLoader />
      <AppRoutes />
    </div>
  )
}

export default App
