import { hashStringToSeed, mulberry32 } from "@/lib/prng";
import type { Customer, CustomerPlan } from "@/lib/mock-data/types";

const random = mulberry32(hashStringToSeed("mock-customers-v1"));

const NAME_PREFIXES = [
  "Acme",
  "Nova",
  "Kestrel",
  "Solstice",
  "Harbor",
  "Cascade",
  "Meridian",
  "Pinnacle",
  "Vantage",
  "Quantum",
  "Silverline",
  "Crestwood",
  "Ironwood",
  "Bluewave",
  "Northgate",
  "Amberfield",
  "Cobalt",
  "Lighthouse",
  "Vertex",
  "Brightpath",
];

const NAME_SUFFIXES = [
  "Robotics",
  "Analytics",
  "Logistics",
  "Media",
  "Studio",
  "Health",
  "Foods",
  "Legal",
  "Systems",
  "Labs",
  "Dynamics",
  "Group",
  "Partners",
  "Works",
  "Collective",
  "Networks",
  "Ventures",
  "Solutions",
  "Industries",
  "Technologies",
];

const CONTACT_FIRST_NAMES = [
  "Jamie",
  "Alex",
  "Morgan",
  "Taylor",
  "Jordan",
  "Casey",
  "Riley",
  "Sam",
  "Drew",
  "Avery",
];

const CONTACT_LAST_NAMES = [
  "Chen",
  "Rivera",
  "Blake",
  "Brooks",
  "Kim",
  "Nguyen",
  "Anders",
  "Patel",
  "Foster",
  "Diaz",
];

const PLANS: CustomerPlan[] = ["Starter", "Pro", "Enterprise"];
const PLAN_WEIGHTS = [0.35, 0.45, 0.2];

function weightedPick<T>(items: T[], weights: number[]): T {
  const roll = random();
  let cumulative = 0;
  for (let i = 0; i < items.length; i += 1) {
    cumulative += weights[i]!;
    if (roll <= cumulative) return items[i]!;
  }
  return items[items.length - 1]!;
}

/** Fisher–Yates shuffle using the module's seeded PRNG. */
function shuffledIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j]!, indices[i]!];
  }
  return indices;
}

function fakePhone(): string {
  const area = 200 + Math.floor(random() * 700);
  const mid = 100 + Math.floor(random() * 900);
  const last = 1000 + Math.floor(random() * 9000);
  return `+1 (${area}) ${mid}-${last}`;
}

const CUSTOMER_COUNT = 100;
const NOW = new Date("2026-07-09T12:00:00.000Z").getTime();
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;
// Accounts are older than the ticket window — spread over the last 2 years.
const ACCOUNT_AGE_MS = 730 * 24 * 60 * 60 * 1000;

function buildCompanyNames(count: number): string[] {
  const allCombos: string[] = [];
  for (const prefix of NAME_PREFIXES) {
    for (const suffix of NAME_SUFFIXES) {
      allCombos.push(`${prefix} ${suffix}`);
    }
  }
  const order = shuffledIndices(allCombos.length);
  return order.slice(0, count).map((i) => allCombos[i]!);
}

function seatsForPlan(plan: CustomerPlan): number {
  if (plan === "Enterprise") return 20 + Math.floor(random() * 180);
  if (plan === "Pro") return 3 + Math.floor(random() * 20);
  return 1 + Math.floor(random() * 3);
}

export const MOCK_CUSTOMERS: Customer[] = buildCompanyNames(CUSTOMER_COUNT).map(
  (name, index) => {
    const contactFirst =
      CONTACT_FIRST_NAMES[Math.floor(random() * CONTACT_FIRST_NAMES.length)]!;
    const contactLast =
      CONTACT_LAST_NAMES[Math.floor(random() * CONTACT_LAST_NAMES.length)]!;
    const plan = weightedPick(PLANS, PLAN_WEIGHTS);
    const domain = name.toLowerCase().replace(/[^a-z]/g, "");
    const createdAt = new Date(
      NOW - random() * ACCOUNT_AGE_MS - NINETY_DAYS_MS,
    ).toISOString();

    return {
      id: `cust_${String(index + 1).padStart(3, "0")}`,
      name,
      contactName: `${contactFirst} ${contactLast}`,
      email: `${contactFirst.toLowerCase()}@${domain}.com`,
      phone: fakePhone(),
      plan,
      seats: seatsForPlan(plan),
      healthScore: Math.round(40 + random() * 60),
      createdAt,
    } satisfies Customer;
  },
);
