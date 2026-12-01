import { connection } from "next/server";

/** Minimal liveness check. Reveals no configuration, versions or secrets. */
export async function GET() {
  await connection();
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
