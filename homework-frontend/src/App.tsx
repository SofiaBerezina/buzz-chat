import "./App.css"
import { AuthPage } from "./features/auth/AuthPage"
import { useAppSelector } from "./app/hooks"
import { ChatPage } from "./features/chat/ChatPage"

const App = () => {
  const { token } = useAppSelector(state => state.user)
  return (
    <div className="App">
      {token ? <ChatPage /> : <AuthPage />}
    </div>
  )
}

export default App
