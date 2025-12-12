export type ContactInfo = {
  id: string;
  icon: string;
  label: string;
  link: string;
  hotkey: string;
  external: boolean;
};

export const contactInfo: ContactInfo[] = [
  {
    id: "email",
    icon: "󰇮",
    label: "Email: jhuynh226@gmail.com",
    link: "mailto:jhuynh226@gmail.com",
    hotkey: "e",
    external: true
  },
  {
    id: "linkedin",
    icon: "",
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/john-huynh1/",
    hotkey: "l",
    external: true
  },
  {
    id: "github",
    icon: "",
    label: "GitHub",
    link: "https://github.com/jhuynh226",
    hotkey: "g",
    external: true
  },
  {
    id: "resume",
    icon: "󰈙",
    label: "Resume",
    link: "/resume",
    hotkey: "r",
    external: false
  },
 /*  {
    id: "youtube",
    icon: "",
    label: "YouTube",
    link: "https://www.youtube.com/@jhuynh226",
    hotkey: "y",
    external: true
   */
]