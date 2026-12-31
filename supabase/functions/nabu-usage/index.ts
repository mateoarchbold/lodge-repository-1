// Supabase Edge Function: nabu-usage (#229)
//
// The iPhone's Shortcuts app calls this link when an app opens or closes:
//   GET ?t=<private token>&e=open|close&l=es|en
// It answers with one line of text, ready to show as a notification.
//
// "Verify JWT" must be OFF (the phone isn't logged in). The token only lets
// the phone add minutes to one habit; it can't read notes or the account.
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const text = (s: string, status = 200) =>
  new Response(s, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

Deno.serve(async (req) => {
  const q = new URL(req.url).searchParams;
  const es = q.get("l") === "es", token = q.get("t") || "", event = q.get("e") || "";
  if (req.method !== "GET" || !/^[0-9a-f]{64}$/.test(token) || !["open", "close"].includes(event)) {
    return text(es ? "Nabu: enlace no válido" : "Nabu: link not valid", 400);
  }
  const { data, error } = await db.rpc("nabu_app_ping", { p_token: token, p_event: event });
  if (error) { console.error("ping failed:", error.message); return text(es ? "Nabu: no se pudo guardar" : "Nabu: couldn't save", 500); }
  if (!data) return text(es ? "Nabu: este enlace ya no está conectado" : "Nabu: this link is no longer connected", 404);
  return text(es ? `${data.app}: ${data.minutes} de ${data.limit} min hoy` : `${data.app}: ${data.minutes} of ${data.limit} min today`);
});
