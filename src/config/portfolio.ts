export type ProjectTool = {
  icon: string;
  name: string;
};

export type Project = {
  id: string;
  name: string;
  image: string;
  tools: ProjectTool[];
  githubUrl?: string;
};

type Tech = {
  category: string;
  tech: string;
};

export const techStack: Tech[] = [
  {
    category: 'Languages',
    tech: 'JS/TS, Python, SQL, Java'
  },

  {
    category: 'Frontend',
    tech: 'React, Tailwind, Vite'
  },

  {
    category: 'Backend',
    tech: 'Firebase, Node.js, Express'
  },

  {
    category: 'Tools',
    tech: 'Git, GitHub, NPM, Bash, PS'
  },
];



export const projects: Project[] = [
  {
    id: "monochrome-rice",
    name: "Monochrome Rice",
    image: "/rice.png",
    githubUrl: "https://github.com/jhuynh226/monochrome-thinkpad-rice",
    tools: [
      { icon: "", name: "YAML" },
      { icon: "", name: "JSON" },
      { icon: "", name: "CSS" },
      { icon: "", name: "PowerShell" }
    ]
  },

  {
    id: "personal-website",
    name: "Personal Website",
    image: "/website.png",
    githubUrl: "https://github.com/jhuynh226/jhuynhdev-website",
    tools: [
      { icon: "", name: "React" },
      { icon: "", name: "TypeScript" },
      { icon: "", name: "Vite" },
      { icon: "", name: "CSS" },
      { icon: "", name: "Framer Motion" },
      { icon: "", name: "Firebase" },
      { icon: "", name: "Git + GitHub" }
    ]
  }
];