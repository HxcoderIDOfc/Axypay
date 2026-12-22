import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function GET(request: NextRequest) {
  const expectedToken = process.env.GOPAY_CONNECTOR_TOKEN;
  if (!expectedToken) return jsonError("Connector belum dikonfigurasi di server.", 503);
  const authorization = request.headers.get("authorization") ?? "";
  const suppliedToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!suppliedToken || !safeEqual(suppliedToken, expectedToken)) return jsonError("Unauthorized.", 401);

  try {
    const events = await prisma.goPayNotification.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
      select: { eventId: true, amount: true, currency: true, detectedAt: true, createdAt: true, whatsappStatus: true },
    });
    return NextResponse.json({ ok: true, events });
  } catch (error) {
    console.error("GoPay connector dashboard error:", error);
    return jsonError("Gagal mengambil notifikasi.", 500);
  }
}

export async function POST(request: NextRequest) {
  const expectedToken = process.env.GOPAY_CONNECTOR_TOKEN;
  if (!expectedToken) return jsonError("Connector belum dikonfigurasi di server.", 503);

  const authorization = request.headers.get("authorization") ?? "";
  const suppliedToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!suppliedToken || !safeEqual(suppliedToken, expectedToken)) {
    return jsonError("Unauthorized.", 401);
  }

  const allowedPackages = (process.env.GOPAY_ANDROID_PACKAGE_IDS ?? "")
    .split(",").map((value) => value.trim()).filter(Boolean);
  if (allowedPackages.length === 0) {
    return jsonError("Daftar package ID GoPay Merchant belum dikonfigurasi.", 503);
  }

  const raw = await request.text();
  if (raw.length > 4096) return jsonError("Payload terlalu besar.", 413);

  let payload: {
    eventId?: unknown;
    amount?: unknown;
    currency?: unknown;
    sourcePackage?: unknown;
    detectedAt?: unknown;
  };
  try {
    payload = JSON.parse(raw);
  } catch {
    return jsonError("JSON tidak valid.", 400);
  }

  const eventId = typeof payload.eventId === "string" ? payload.eventId.trim() : "";
  const sourcePackage = typeof payload.sourcePackage === "string" ? payload.sourcePackage.trim() : "";
  const amount = Number(payload.amount);
  const currency = typeof payload.currency === "string" ? payload.currency : "IDR";
  const detectedAt = typeof payload.detectedAt === "string" ? new Date(payload.detectedAt) : new Date();

  if (!/^[a-zA-Z0-9:_-]{12,160}$/.test(eventId)) return jsonError("eventId tidak valid.", 400);
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 2_000_000_000) return jsonError("Nominal tidak valid.", 400);
  if (currency !== "IDR") return jsonError("Mata uang tidak didukung.", 400);
  if (!allowedPackages.includes(sourcePackage)) return jsonError("Sumber notifikasi tidak diizinkan.", 403);
  if (Number.isNaN(detectedAt.getTime())) return jsonError("Waktu notifikasi tidak valid.", 400);

  try {
    const saved = await prisma.goPayNotification.create({
      data: { eventId, amount, currency, sourcePackage, detectedAt },
    });

    let whatsappStatus = "NOT_CONFIGURED";
    const whatsappUrl = process.env.AXYPAY_WHATSAPP_WEBHOOK_URL;
    if (whatsappUrl) {
      try {
        const destination = new URL(whatsappUrl);
        if (destination.protocol !== "https:") throw new Error("WhatsApp webhook harus menggunakan HTTPS.");
        const message = {
          event: "gopay.payment_notification",
          eventId,
          amount,
          currency,
          detectedAt: detectedAt.toISOString(),
          source: "GoPay Merchant Android notification",
          verification: "NOT_VERIFIED_BY_PROVIDER",
          message: `Notifikasi pembayaran GoPay terdeteksi: Rp${amount.toLocaleString("id-ID")} (belum diverifikasi oleh API penyedia).`,
        };
        const body = JSON.stringify(message);
        const secret = process.env.AXYPAY_WHATSAPP_WEBHOOK_SECRET ?? "";
        const signature = secret ? createHmac("sha256", secret).update(body).digest("hex") : "";
        const response = await fetch(destination, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            ...(signature ? { "x-axypay-signature": `sha256=${signature}` } : {}),
          },
          body,
          signal: AbortSignal.timeout(5000),
        });
        whatsappStatus = response.ok ? "SENT" : "FAILED";
      } catch {
        whatsappStatus = "FAILED";
      }
    }

    await prisma.goPayNotification.update({
      where: { id: saved.id },
      data: { whatsappStatus },
    });

    return NextResponse.json({
      ok: true,
      accepted: true,
      eventId,
      duplicate: false,
      whatsappStatus,
      verification: "NOT_VERIFIED_BY_PROVIDER",
    });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ ok: true, accepted: true, eventId, duplicate: true });
    }
    console.error("GoPay connector notification error:", error);
    return jsonError("Gagal menyimpan notifikasi.", 500);
  }
}
