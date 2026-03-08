import type { VListHandle } from "virtua";
import { VList } from "virtua"
import { Message } from "../messages/Message"
import type { User } from "../../services/api"
import "./virtualScroll.css"
import { forwardRef } from "react"

interface VirtualScrollProps {
  messages: Array<{ username: string; body: string }>
  currentUser: User
}

export const VirtualScroll = forwardRef<VListHandle, VirtualScrollProps>(
  ({ messages, currentUser }, ref) => {

    return (
      <VList ref={ref} className="virtual-message-list">
        <div key="first-placeholder" className="virtual-scroll-placeholder" />
        {messages.map((msg, index) => (
          <div key={index} className="virtual-message-wrapper">
            <Message
              username={msg.username}
              body={msg.body}
              isOwnMessage={msg.username === currentUser.username}
            />
          </div>
        ))}
        <div key="last-placeholder" className="virtual-scroll-placeholder" />
      </VList>
    )
  },
)
