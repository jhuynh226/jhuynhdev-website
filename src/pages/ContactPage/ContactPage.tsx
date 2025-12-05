import "./ContactPage.css"
import { useEffect } from "react"
import { useNavigate } from "react-router"
import { ContactLink } from "./components/ContactLink"
import { HomeIcon } from "../../components/HomeIcon/HomeIcon"
import { contactInfo } from "../../config/contact"

export function ContactPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const pressedKey = event.key.toLowerCase();

      const match = contactInfo.find(
        item => item.hotkey.toLowerCase() === pressedKey);

      if (match) {
        if (match.external) {
          window.open(match.link, "_blank");
        } else {
          navigate(match.link);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [navigate]);

  return (
    <div className="contact-page-container">
      <title>Contact Information</title>

      <HomeIcon />

      {contactInfo.map((contact) => {
        return (
          <ContactLink
            key={contact.id}
            icon={contact.icon}
            label={contact.label}
            link={contact.link}
            hotkey={contact.hotkey}
            external={contact.external}
          />
        )
      })}

      <div className="gif-container gif-container-bottom-right">
        <img 
          src="mob-psycho-jojo-face.webp"  
          alt=""
          className="gif"
        />
      </div>

      <div className="gif-container gif-container-bottom-left">
        <img 
          src="cat-poke.webp"  
          alt=""
          className="gif"
        />
      </div>
    </div>
  )
}