export type UpdateEntry = {
  id: string;
  author: string;
  version: string;
  timestamp: string;
  description: string[];
}

export const updateEntries: UpdateEntry[] = [
  {
    id: "0.0.4",
    author: "jhuynh",
    version: "0.0.4",
    timestamp: "Dec 4th, 2025",
    description: [
      "AIM PAGE FINISHED BOOOOOOOOM",
      "many future optimizations to be made with aim page (specifically for data storage and naming consistency)",
      "added gifs to contact page",
      "changed styling on updates page",
      "converted gifs to webp whenever optimal",
      "still didn't do resume page (gonna be last atp)",
      "went back and added typescript type hints where applicable",
      "sporadic code cleanup",
      "next update: ricing page",
    ]
  },
  {
    id: "0.0.3",
    author: "jhuynh",
    version: "0.0.3",
    timestamp: "Dec 3rd, 2025",
    description: [
      "Didn't do resume page :(",
      "Contact Page initial release",
      "Fixed bug with Update History being unscrollable",
      "Next Update: Resume Page probably"
    ]
  },
  {
    id: "0.0.2",
    author: "jhuynh",
    version: "0.0.2",
    timestamp: "Dec 3rd, 2025",
    description: [
      "Second update!!! (woohoo)",
      "Home icon for quick navigation back",
      "Implementation for Quit kinda? Can't close windows directly in TS/JS due to security reasons :/",
      "Next Update: Resume Page probably"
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