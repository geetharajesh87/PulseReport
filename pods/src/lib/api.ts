import { QueryClient } from "@tanstack/react-query";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
};

export type Impediment = {
  id: string;
  title: string;
  description?: string;
  severity: "low" | "medium" | "high";
};

export type UsefulLink = {
  id: string;
  label: string;
  url: string;
};

export type Project = {
  id: string;
  name: string;
  status: "on_track" | "at_risk" | "off_track";
  owner: string;
  budgetUsedPct?: number;
  progressPct?: number;
};

export type Pod = {
  id: string;
  name: string;
  description?: string;
  majorWins: string[];
  projects: Project[];
  team: TeamMember[];
  impediments: Impediment[];
  links: UsefulLink[];
};

const API_BASE = import.meta.env.VITE_API_URL ?? "";

async function safeFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE) throw new Error("API base not configured");
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

// Mock data fallback
const mockPods: Pod[] = [
  {
    id: "pod-a",
    name: "Pod A",
    description: "Checkout & Payments",
    majorWins: [
      "Launched 1-click checkout",
      "Reduced payment failures by 12%",
    ],
    projects: [
      { id: "p1", name: "Checkout revamp", status: "on_track", owner: "Ava" , progressPct: 72, budgetUsedPct: 61},
      { id: "p2", name: "Payment retries", status: "at_risk", owner: "Noah", progressPct: 48, budgetUsedPct: 55},
    ],
    team: [
      { id: "t1", name: "Ava Patel", role: "PM" },
      { id: "t2", name: "Noah Kim", role: "Tech Lead" },
      { id: "t3", name: "Liam Chen", role: "Engineer" },
    ],
    impediments: [
      { id: "i1", title: "Vendor API rate limits", severity: "medium" },
    ],
    links: [
      { id: "l1", label: "Figma", url: "https://figma.com/file/xyz" },
      { id: "l2", label: "Jira Board", url: "https://jira.example.com/browse/CHECK" },
    ],
  },
  {
    id: "pod-b",
    name: "Pod B",
    description: "Onboarding",
    majorWins: ["Improved activation +8%"],
    projects: [
      { id: "p3", name: "Signup flow", status: "on_track", owner: "Mia", progressPct: 64, budgetUsedPct: 40 },
    ],
    team: [
      { id: "t4", name: "Mia Lopez", role: "PM" },
      { id: "t5", name: "Ethan Park", role: "Engineer" },
    ],
    impediments: [],
    links: [
      { id: "l3", label: "Confluence", url: "https://confluence.example.com/onboarding" },
    ],
  },
];

export async function getPods(params?: { month?: string; week?: string }): Promise<Pod[]> {
  try {
    const query = new URLSearchParams();
    if (params?.month) query.set("month", params.month);
    if (params?.week) query.set("week", params.week);
    const q = query.toString();
    return await safeFetch<Pod[]>(`/pods${q ? `?${q}` : ""}`);
  } catch (e) {
    // fallback
    return mockPods;
  }
}

export async function getPodById(id: string): Promise<Pod> {
  try {
    return await safeFetch<Pod>(`/pods/${id}`);
  } catch (e) {
    const found = mockPods.find((p) => p.id === id);
    if (!found) throw e;
    return found;
  }
}

export const queryClient = new QueryClient();
