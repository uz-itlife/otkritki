import { issueToken } from "@/lib/unlock";

/* Demo checkout: hands out access without charging. Disabled unless PAYMENT_PROVIDER=demo. */
export async function POST() {
  if (process.env.PAYMENT_PROVIDER !== "demo") {
    return Response.json({ error: "Демо-оплата выключена." }, { status: 404 });
  }
  return Response.json({ token: issueToken(30) });
}
