import * as dotenv from "dotenv";
import { onRequest } from "firebase-functions/v2/https";

dotenv.config();

type Language = {
  name: string;
  color: string;
};

type Repo = {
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

type GithubResponse = {
  data: {
    user: {
      pinnedItems: {
        nodes: Repo[];
      };
    };
  };
  errors?: Array<{ message: string }>;
};

const GITHUB_USERNAME = "jhuynh226";
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const getPinnedRepos = onRequest(
  { cors: true },
  async (req, res) => {
    if (req.method === "OPTIONS") {
      res.set(CORS_HEADERS);
      res.status(204).send("");
      return;
    }

    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      res.set(CORS_HEADERS);
      res.status(500).json({ error: "GitHub token not configured" });
      return;
    }

    const query = `
      query GetPinnedRepos($username: String!) {
        user(login: $username) {
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                id
                name
                description
                url
                stargazerCount
                primaryLanguage {
                  name
                  color
                }
                languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
                  nodes {
                    name
                    color
                  }
                }
                owner {
                  login
                  avatarUrl
                }
                updatedAt
              }
            }
          }
        }
      }
    `;

    try {
      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "Firebase-Cloud-Function",
        },
        body: JSON.stringify({
          query,
          variables: { username: GITHUB_USERNAME },
        }),
      });

      if (!response.ok) {
        throw new Error(`GitHub API responded with status ${response.status}`);
      }

      const data = (await response.json()) as GithubResponse;

      // Check for GraphQL errors
      if (data.errors) {
        console.error("GitHub GraphQL errors:", data.errors);
        res.set(CORS_HEADERS);
        res.status(500).json({ 
          error: "GitHub API error",
          details: data.errors 
        });
        return;
      }

      // Validate response structure
      if (!data?.data?.user?.pinnedItems?.nodes) {
        res.set(CORS_HEADERS);
        res.status(500).json({ 
          error: "Unexpected GitHub API response structure" 
        });
        return;
      }

      res.set(CORS_HEADERS);
      res.json(data.data.user.pinnedItems.nodes);

    } catch (error) {
      console.error("Error fetching pinned repos:", error);
      res.set(CORS_HEADERS);
      res.status(500).json({ 
        error: "Failed to fetch pinned repos",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  }
);