export type MenuItem = {
  id: string;
  label: string;
  hotkey: string;
  icon: string;
  route: string;
};

export const menuItems: MenuItem[] = [
    {
      id: "/portfolio",
      label: "Portfolio",
      hotkey: "p",
      icon: "󰉋",
      route: "/portfolio"
    },
    {
      id: "/resume",
      label: "Resume",
      hotkey: "r",
      icon: "󰈙",
      route: "/resume"
    },
    {
      id: "/contact",
      label: "Contact",
      hotkey: "c",
      icon: "󰛋",
      route: "/contact"
    },
    {
      id: "/aim",
      label: "Aim / Kovaaks",
      hotkey: "a",
      icon: "",
      route: "/aim"
    },
    // {
    //   id: "/rice",
    //   label: "OS Ricing",
    //   hotkey: "o",
    //   icon: "󰟪",
    //   route: "/rice"
    // },
    {
      id: "/updates",
      label: "Update History",
      hotkey: "u",
      icon: "",
      route: "/updates"
    },
    {
      id: "/stats",
      label: "Stats",
      hotkey: "s",
      icon: "󰄨",
      route: "/stats"
    },
    {
      id: "/quit",
      label: "Quit",
      hotkey: "q",
      icon: "󰖔",
      route: "/quit"
    },
  ];