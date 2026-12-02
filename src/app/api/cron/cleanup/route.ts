import { cleanup } from "@/lib/cardStore";

/* Daily from vercel.json: removes cards older than 90 days. Vercel sends "Authorization: Bearer $CRON_SECRET". */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const removed = await cleanup();
  return Response.json({ removed });
}
