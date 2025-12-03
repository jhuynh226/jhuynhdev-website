import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Selector } from "./components/Selector.tsx"
import { menuItems } from "../../config/menu.ts";
import johnAscii from '../../assets/john-huynh.txt?raw';
import "./HomePage.css";

export function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const pressedKey = event.key.toLowerCase();

      const match = menuItems.find(
        item => item.hotkey.toLowerCase() === pressedKey);

      if (match) {
        navigate(match.route);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return (
    <div className="home-page-container">
      <div className="john-banner">
        <pre style={{ fontFamily: 'monospace', color: 'white' }}>
          {johnAscii}
        </pre>
      </div>

      {menuItems.map((item) => {
        return (
          <Selector
            key={item.id}
            label={item.label}
            hotkey={item.hotkey}
            icon={item.icon}
            route={item.route}
          />
        )
      })}

      <div className="built-by-text">built by john :D</div>
    </div>
  )
}