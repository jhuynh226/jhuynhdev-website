import axios from "axios";
import { useEffect, useState } from "react";
import { useHotkeyHome } from "../../hooks/useHotkeyHome";
import { useBlock } from "../../hooks/useBlock";
import { usePreloadImages } from "../../hooks/usePreloadImages";
import { PortfolioHeader } from "./components/PortfolioHeader";
import { AboutmeTech } from "./components/AboutmeTech";
import { Projects } from "./components/Projects";
import { Github } from "./components/Github";
import { GridFabMenu } from "../../components/GridFabMenu"
import "./PortfolioPage.css"

type Language = {
  name: string;
  color: string;
};

export type Repo = {
  id: string;
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  languages: {
    nodes: Language[];
  };
  owner: {
    login: string;
    avatarUrl: string;
  };
  updatedAt: string;
};


export function PortfolioPage() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useHotkeyHome();
  useBlock();

  const loadImages = [
    "/tomomi-nomiya.jpg",
    "/website.png",
    "/rice.png"
  ]

  const imagesLoaded = usePreloadImages(loadImages);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-personal-website-stats-383fe.cloudfunctions.net/getPinnedRepos"
        );

        setRepos(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load repos");
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  if (!imagesLoaded || loading) {
    return (
      <div className="portfolio-loading-screen">
        <div className="portfolio-spinner"></div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="portfolio-loading-screen">
        <div className="portfolio-spinner"></div>
      </div>
    );
  }

  return (
    <div className="portfolio-page-container">
      <title>Portfolio</title>

      <GridFabMenu />

      <PortfolioHeader />

      <AboutmeTech />

      <Github
        repos={repos}
        loading={loading}
        error={error}
      />

      <Projects />

      <div className="portfolio-spacer"></div>
    </div>
  )
}