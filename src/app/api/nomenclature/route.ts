import { NextResponse } from "next/server";

const BASE_URL = process.env.TABLECRM_BASE_URL ?? "https://app.tablecrm.com";
const TOKEN = process.env.TABLECRM_TOKEN;

async function forward(method: "GET" | "POST", payload?: unknown) {
  if (!TOKEN) {
    return NextResponse.json(
      { message: "TABLECRM_TOKEN is missing" },
      { status: 500 }
    );
  }

  const url = `${BASE_URL}/api/v1/nomenclature/?token=${TOKEN}`;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: method === "POST" ? JSON.stringify(payload ?? {}) : undefined,
    cache: "no-store",
  });

  const text = await res.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  return NextResponse.json(data, { status: res.status });
}

export async function GET() {
  return forward("GET");
}

export async function POST(req: Request) {
  const body = await req.json();
  const first = await forward("POST", body);
  if (first.status < 400) return first;

  const isArray = Array.isArray(body);
  if (!isArray) {
    const second = await forward("POST", [body]);
    return second;
  }

  return first;
}