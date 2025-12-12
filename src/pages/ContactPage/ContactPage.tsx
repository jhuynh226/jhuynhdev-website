import { useEffect } from "react"
import { useNavigate } from "react-router"
import { useHotkeyHome } from "../../hooks/useHotkeyHome"
import { motion } from "framer-motion"
import { GridFabMenu } from "../../components/GridFabMenu"
import { ContactLink } from "./components/ContactLink"
import { contactInfo } from "../../config/contact"
import "./ContactPage.css"

export function ContactPage() {
  const navigate = useNavigate();
  useHotkeyHome();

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

      <GridFabMenu />

      {contactInfo.map((contact, index) => {
        return (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <ContactLink
              icon={contact.icon}
              label={contact.label}
              link={contact.link}
              hotkey={contact.hotkey}
              external={contact.external}
            />
          </motion.div>
        )
      })}
    </div>
  )
}