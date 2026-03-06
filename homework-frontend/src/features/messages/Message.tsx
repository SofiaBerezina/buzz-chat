import './message.css';

interface MessageProps {
  username: string;
  body: string;
  isOwnMessage: boolean;
}

export const Message = ({ username, body, isOwnMessage }: MessageProps) => {
  return (
    <div className={`message ${isOwnMessage ? 'own' : 'other'}`}>
        <span className="message__username">{username}</span>
        <p className="message__text">{body}</p>
    </div>
  );
};