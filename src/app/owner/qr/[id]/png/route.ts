import QRCode from "qrcode";
import { getOwnedQr } from "@/lib/db/repo";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== "owner") {
    return new Response("Sign in required.", { status: 401 });
  }
  const { id } = await context.params;
  const qr = await getOwnedQr(session.restaurantId, id);
  if (!qr || qr.revokedAt) return new Response("QR code not found.", { status: 404 });
  const env = readEnv();
  if (!env.ok) return new Response("Setup is incomplete.", { status: 500 });

  const png = await QRCode.toBuffer(`${env.appUrl}/m/${qr.token}`, {
    type: "png",
    width: 720,
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#2c2825", light: "#fffdf9" },
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
    },
  });
}
