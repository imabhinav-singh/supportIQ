import { NextResponse } from "next/server";

import { revenueHistory } from "@/features/subscriptions/api/subscriptions.store";

export async function GET() {
  return NextResponse.json({ data: revenueHistory });
}
