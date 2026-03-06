import { sendMessage } from "../messages/messagesSlice"
import "./footer.css"
import { useAppDispatch } from "../../app/hooks"
import { useAppSelector } from "../../app/hooks"

interface FooterProps {
  newMessage: string;
  setNewMessage: (value: string) => void;
}

export const Footer = ({ newMessage, setNewMessage }: FooterProps) => {
  const dispatch = useAppDispatch()
  const { token } = useAppSelector((state) => state.user);
  const { loading } = useAppSelector((state) => state.messages);
  const handleSendMessages = async (event: React.FormEvent) => {
    event.preventDefault();
    if (newMessage.trim() && token) {
      await dispatch(sendMessage({ token, body: newMessage }))
      setNewMessage("");
    }
  }
  return (
    <footer className="chat__footer">
      <form onSubmit={handleSendMessages} className="chat__form">
        <input
          type="text"
          value={newMessage}
          className="chat__input"
          placeholder="Enter message..."
          onChange={e => setNewMessage(e.target.value)}
        />
        <button
          className="chat__button-send"
          type="submit"
          disabled={!newMessage.trim() || loading}
        >
          Send
        </button>
      </form>
    </footer>
  )
}