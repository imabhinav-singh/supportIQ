import { hashStringToSeed, mulberry32 } from "@/lib/prng";
import type { Agent, AgentRole, AgentStatus } from "@/lib/mock-data/types";

const random = mulberry32(hashStringToSeed("mock-agents-v1"));

const FIRST_NAMES = [
  "Priya",
  "Marcus",
  "Elena",
  "Sam",
  "Noah",
  "Ines",
  "Kwame",
  "Yuki",
  "Fatima",
  "Liam",
  "Sofia",
  "Diego",
  "Amara",
  "Lucas",
  "Mei",
  "Oliver",
  "Zara",
  "Ethan",
  "Nadia",
  "Theo",
];

const LAST_NAMES = [
  "Nair",
  "Webb",
  "Torres",
  "Okafor",
  "Bennett",
  "Silva",
  "Mensah",
  "Tanaka",
  "Haddad",
  "Murphy",
  "Rossi",
  "Alvarez",
  "Osei",
  "Chen",
  "Wong",
  "Fischer",
  "Novak",
  "Karim",
  "Reyes",
  "Larsen",
];

const ROLE_WEIGHTS: [AgentRole, number][] = [
  ["Support Engineer", 0.55],
  ["Senior Support Engineer", 0.3],
  ["Support Lead", 0.1],
  ["Team Lead", 0.05],
];

const STATUS_WEIGHTS: [AgentStatus, number][] = [
  ["Online", 0.55],
  ["Away", 0.25],
  ["Offline", 0.2],
];

function weightedPick<T>(weighted: [T, number][]): T {
  const roll = random();
  let cumulative = 0;
  for (const [value, weight] of weighted) {
    cumulative += weight;
    if (roll <= cumulative) return value;
  }
  return weighted[weighted.length - 1]![0];
}

function shuffledIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j]!, indices[i]!];
  }
  return indices;
}

const AGENT_COUNT = 20;

function buildFullNames(count: number): string[] {
  const combos: string[] = [];
  for (const first of FIRST_NAMES) {
    for (const last of LAST_NAMES) {
      combos.push(`${first} ${last}`);
    }
  }
  const order = shuffledIndices(combos.length);
  return order.slice(0, count).map((i) => combos[i]!);
}

export const MOCK_AGENTS: Agent[] = buildFullNames(AGENT_COUNT).map(
  (name, index) => {
    const [firstName] = name.split(" ");
    return {
      id: `agent_${String(index + 1).padStart(2, "0")}`,
      name,
      email: `${firstName!.toLowerCase()}@acmesupport.com`,
      role: weightedPick(ROLE_WEIGHTS),
      status: weightedPick(STATUS_WEIGHTS),
    } satisfies Agent;
  },
);
