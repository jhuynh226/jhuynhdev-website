export type UpdateEntry = {
  id: string;
  author: string;
  version: string;
  timestamp: string;
  description: string[];
}

export const updateEntries: UpdateEntry[] = [
  {
    id: "0.0.8",
    author: "jhuynh",
    version: "0.0.8",
    timestamp: "Dec 11th, 2025",
    description: [
      "Complete overhaul on portfolio page",
      "Slightly more mobile friendly?",
      "Fixed bug preventing scrolling on smaller viewports",
      "Many many styling and logic tweaks globally",
      "Next update should be ready for deployment"
    ]
  },
  {
    id: "0.0.7",
    author: "jhuynh",
    version: "0.0.7",
    timestamp: "Dec 9th, 2025",
    description: [
      "PORFOLIO PAGE RELEASE BOOOOOOOOOOOOOOOOOOOOOOOOM",
      "All pages that needed to be worked on are officially finished!",
      "Going to spend a couple days refactoring and moving things into components before deploying to github",
      "Went through a whole mess with firebase but am pulling my github data with my api key placed in *REDACTED*",
      "Will probably go through hell trying to refactor and optimize",
      "Next update: Smaller viewport compatability?"
    ]
  },
  {
    id: "0.0.6",
    author: "jhuynh",
    version: "0.0.6",
    timestamp: "Dec 7th, 2025",
    description: [
      "Resume page release (finally)",
      "Glad I ended up waiting to do it now that I'm using firebase",
      "Force same framer motion style throughout page",
      "Grid menu made to replace the top left home icon",
      "Scrapped ricing page idea",
      "added animations to contact cards",
      "tweaked animations for all pages",
    ]
  },
  {
    id: "0.0.5",
    author: "jhuynh",
    version: "0.0.5",
    timestamp: "Dec 6th, 2025",
    description: [
      "STATS PAGE FINISHED BOOOOOOOOOOOOOM",
      "majority of time spent understanding and setting up firebase + NoSQL",
      "introduced firebase as a quick backend solution for stats page (future plans to move to aws with my own backend)",
      "aim page styling fix",
      "update page styling fix",
      "added animation to homepage",
      "added animation to aim page",
      "added animation to updates page",
      "added animation to contact page",
      "added h hotkey to navigate home on all pages",
      "room for a lot of refactors and optimizations",
      "removed home icons for now",
      "next page: resume? or portfolio? only 2 left"
    ]
  },
  {
    id: "0.0.4",
    author: "jhuynh",
    version: "0.0.4",
    timestamp: "Dec 4th, 2025",
    description: [
      "AIM PAGE FINISHED BOOOOOOOOM",
      "many future optimizations to be made with aim page (specifically with data storage and naming consistency)",
      "added gifs to contact page",
      "changed styling on updates page",
      "converted gifs to webp whenever optimal",
      "still didn't do resume page (gonna be last atp)",
      "went back and added typescript type hints where applicable",
      "code cleanup",
      "next update: ricing page?",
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
    timestamp: "Dec 3rd, 2025",
    description: [
      "First update!!! (woohooooooo)",
      "Homepage initial release",
      "Update Log initial release",
      "Next Update: Implementation for Quit on HomePage"
    ]
  }
]