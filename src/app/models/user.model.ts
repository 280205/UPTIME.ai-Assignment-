export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  bio: string;
  company: string;
  location: string;
  email: string | null;
  blog: string;
  twitter_username: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  html_url: string;
}

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  visibility: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface ActivityItem {
  type: string;
  repo: string;
  action: string;
  date: string;
  count?: number;
}
