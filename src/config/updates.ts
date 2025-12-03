export type UpdateEntry = {
  id: string;
  author: string;
  version: string;
  timestamp: string;
  description: string[];
}

export const updateEntries: UpdateEntry[] = [
  {
    id: "0.0.2",
    author: "jhuynh",
    version: "0.0.2",
    timestamp: "Dec 3, 2025",
    description: [
      "Second update!!! (woohoo)",
      "Home icon for quick navigation back",
      "Implementation for Quit kinda? Can't close windows directly in TS/JS due to security reasons :/",
      "Next Update: Resume section probably"
    ]
  },
  {
    id: "0.0.1",
    author: "jhuynh",
    version: "0.0.1",
    timestamp: "Dec 3, 2025",
    description: [
      "First update!!! (woohooooooo)",
      "Homepage initial release",
      "Update Log initial release",
      "Next Update: Implementation for Quit on HomePage"
    ]
  }
]