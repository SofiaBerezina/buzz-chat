import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { useEffect, useRef, useState } from "react"
import { fetchMessages } from "../messages/messagesSlice"
import "./chat.css";
import { Header } from "./Header"
import { Footer } from "./Footer"
import { VirtualScroll } from "./VirtualScroll"
import type { VListHandle } from 'virtua';

export const ChatPage = () => {
  const dispatch = useAppDispatch();
  const [newMessage, setNewMessage] = useState("");
  const { user, token } = useAppSelector((state) => state.user);
  const { messages, loading, error } = useAppSelector((state) => state.messages);
  const virtualListRef = useRef<VListHandle>(null);
  const prevMessagesLengthRef = useRef(messages.length);
  const hasAutoScrolledRef = useRef(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && messages.length > 0 && virtualListRef.current) {
      virtualListRef.current.scrollToIndex(messages.length + 1, {
        align: 'end',
        smooth: false
      });
    }
  }, [isMounted, messages.length]);


  useEffect(() => {
    if (token) {
      dispatch(fetchMessages(token));
    }
  }, [dispatch, token]);

  useEffect(() => {
    hasAutoScrolledRef.current = false;
    prevMessagesLengthRef.current = 0;
  }, [user?.username]);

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

        {!error && (
          <>
            {loading && messages.length === 0 ? (
              <div className="loading-messages">Загрузка сообщений...</div>
            ) : (
              <>
                {messages.length > 0 ? (
                  <VirtualScroll
                    key={messages.length}
                    ref={virtualListRef}
                    messages={messages}
                    currentUser={user}
                  />
                ) : (
                  <div className="no-messages">
                    <img src="/hand-dove.gif" alt="hand-dove emoji" className="emoji"/>
                    <span>Ooops! No messages yet...</span>
                    <span>Say Hello to your friends</span>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>
      <Footer
        newMessage={newMessage}
        setNewMessage={setNewMessage}
      />
    </section>
  )

}