import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { useEffect, useRef, useState } from "react"
import { fetchMessages } from "../messages/messagesSlice"
import { Message } from "../messages/Message"
import "./chat.css";
import { Header } from "./Header"
import { Footer } from "./Footer"

export const ChatPage = () => {
  const dispatch = useAppDispatch();
  const [newMessage, setNewMessage] = useState("");
  const { user, token } = useAppSelector((state) => state.user);
  const { messages, loading, error } = useAppSelector((state) => state.messages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (token) {
      dispatch(fetchMessages(token));
    }
  }, [dispatch, token]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({behavior: "smooth"});
    }
  }, [messages]);

  if (!user) {
    return null;
  }

  return (
    <section className="chat">
      <Header />
      <main className="chat__main">
        {error && (
          <div className="chat__error">
            <span>⚠️</span>
            <span>{error}</span>
            <button onClick={() => token && dispatch(fetchMessages(token))}>
              Повторить
            </button>
          </div>
        )}
        {loading && messages.length === 0 ? (
          <div className="loading-messages">Загрузка сообщений...</div>
        ) : (
          <>
            {messages.map((msg, index) => (
              <Message
                key={index}
                username={msg.username}
                body={msg.body}
                isOwnMessage={msg.username === user?.username}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
        {messages.length === 0 &&
          (<div className="no-messages">
            <img src="/hand-dove.gif" alt="hand-dove emoji" className="emoji"/>
            <span>Ooops! No messages yet...</span>
            <span>Say Hello to your friends</span>
          </div>)}
      </main>
      <Footer
        newMessage={newMessage}
        setNewMessage={setNewMessage}
      />
    </section>
  )

}