import { useEffect, useRef, useState } from "react"
import { logout } from "../user/userSlice"
import "./header.css";
import { useAppDispatch, useAppSelector } from "../../app/hooks"

export const Header = () => {
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.user);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logout());
  }

  return (<header className="chat__header">
    <img className="chat__logo" src="/logo.png" alt="chat-logo" height="70px" />
    <div>
      <span className="username">@{user?.username}</span>
      <div className="chat__burger-container" ref={menuRef}>
        <button
          className={`chat__burger-button ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {isMenuOpen && (
          <ul className="chat__dropdown-menu">
            <li className="chat__dropdown-item">
              <button onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </div>

  </header>)
}