import { Sidebar } from './components/layout/Sidebar'
import { MainPanel } from './components/layout/MainPanel'
import { RightPanel } from './components/layout/RightPanel'
import { ToastContainer } from './components/notifications/Toast'

function App() {
  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-300 antialiased">
      <Sidebar />
      <MainPanel />
      <RightPanel />
      <ToastContainer />
    </div>
  )
}

export default App
