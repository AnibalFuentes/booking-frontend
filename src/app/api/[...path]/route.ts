import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: any) {
  const backendUrl = process.env.BACKEND_URL;

  if (!backendUrl) {
    return new Response("BACKEND_URL no definida", { status: 500 });
  }

  const path = params?.path?.join("/") ?? ""; // 👈 FIX
  const url = `${backendUrl}/api/${path}`;

  const res = await fetch(url, {
    headers: req.headers,
  });

  return new Response(await res.text(), {
    status: res.status,
    headers: res.headers,
  });
}
