import { NextResponse } from "next/server";

let users = []; // temp in-memory storage (resets on server restart)

export async function GET() {
  return NextResponse.json(users);
}

export async function POST(req) {
  const body = await req.json();
  users.push(body);
  return NextResponse.json({ success: true });
}
