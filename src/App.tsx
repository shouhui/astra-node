import { useState } from 'react'
import './App.css'
import AppLayout from './layout/AppLayout'
import ChatPage from './pages/ChatPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AppLayout>
      <ChatPage></ChatPage>
    </AppLayout>
  )
}

export default App
