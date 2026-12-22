"use client";

import { useState } from "react";
import { AppShell, PageHeading } from "@/components/AppShell";

type ConnectorEvent = {
  eventId: string;
  amount: number;
  currency: string;
  detectedAt: string;
  createdAt: string;
  whatsappStatus: string;
};

const steps = [
  ["01", "Siapkan HP Android khusus", "Pasang aplikasi Axypay Connector pada HP yang menerima notifikasi GoPay Merchant."],
  ["02", "Aktifkan akses notifikasi", "Di Android, izinkan Axypay Connector membaca notifikasi. Login GoPay tetap dilakukan di aplikasi GoPay resmi."],
  ["03", "Isi konfigurasi connector", "Masukkan URL Axypay, token connector, dan package ID aplikasi GoPay Merchant yang terpasang."],
  ["04", "Uji notifikasi", "Lakukan transaksi uji. Axypay akan mencatat notifikasi sebagai DETECTED, bukan pembayaran terverifikasi."],
];

export default function GoPayConnectorPage() {
  const [token, setToken] = useState("");
  const [events, setEvents] = useState<ConnectorEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedError, setFeedError] = useState("");

  async function loadEvents() {
    if (!token.trim()) {
      setFeedError("Masukkan connector token untuk membuka riwayat notifikasi.");
      return;
    }
    setLoading(true);
    setFeedError("");
    try {
      const response = await fetch("/api/connectors/gopay/notifications", {
        headers: { Authorization: `Bearer ${token.trim()}` },
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Tidak dapat mengambil notifikasi.");
      setEvents(Array.isArray(data.events) ? data.events : []);
    } catch (error) {
      setFeedError(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell active="/gopay-connector">
      <PageHeading
        eyebrow="DEVICE INTEGRATION / ANDROID"
        title="GoPay Connector"
        description="Teruskan notifikasi GoPay Merchant dari HP Android khusus ke dashboard Axypay dan webhook bot WhatsApp."
      />

      <section className="surface glass" style={{ padding: 20, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div>
            <span className="eyebrow">ANDROID NOTIFICATION BRIDGE</span>
            <h2 style={{ margin: "8px 0" }}>Koneksi perangkat</h2>
            <p style={{ color: "var(--muted)", margin: 0 }}>HP Android khusus · Dashboard Axypay · WhatsApp webhook</p>
          </div>
          <span className="connection-status"><i />Menunggu konfigurasi</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, marginTop: 20 }}>
          <div className="metric"><small>API endpoint</small><b style={{ display: "block", marginTop: 8, fontSize: 13 }}> /api/connectors/gopay/notifications</b></div>
          <div className="metric"><small>Metode autentikasi</small><b style={{ display: "block", marginTop: 8 }}>Bearer token</b></div>
          <div className="metric"><small>Status event</small><b style={{ display: "block", marginTop: 8 }}>DETECTED · belum terverifikasi</b></div>
        </div>
      </section>

      <section className="surface glass" style={{ padding: 20, marginBottom: 14 }}>
        <h2 style={{ marginTop: 0 }}>Riwayat notifikasi masuk</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Masukkan connector token untuk melihat 30 notifikasi terbaru. Token hanya dipakai selama halaman ini terbuka dan tidak disimpan di browser.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            aria-label="Connector token"
            type="password"
            autoComplete="off"
            placeholder="Connector token"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            style={{ flex: "1 1 220px", minWidth: 0, padding: "12px 14px", borderRadius: 10, border: "1px solid var(--line)", background: "rgba(4,9,17,.65)", color: "var(--white)" }}
          />
          <button type="button" className="primary-btn" disabled={loading} onClick={loadEvents} style={{ border: 0, cursor: "pointer" }}>
            {loading ? "Memuat..." : "Tampilkan notifikasi"}
          </button>
        </div>
        {feedError && <p role="alert" style={{ color: "#ff9c9c", marginBottom: 0 }}>{feedError}</p>}
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          {events.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">◷</div>{loading ? "Mengambil notifikasi..." : "Belum ada notifikasi yang ditampilkan."}</div>
          ) : events.map((event) => (
            <article key={event.eventId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", padding: 14, border: "1px solid var(--line)", borderRadius: 12, background: "rgba(5,10,18,.35)" }}>
              <div>
                <b style={{ fontSize: 17 }}>Rp {event.amount.toLocaleString("id-ID")}</b>
                <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 5 }}>{new Date(event.detectedAt).toLocaleString("id-ID")}</div>
                <div style={{ color: "var(--muted)", fontSize: 11, marginTop: 3 }}>ID: {event.eventId.slice(0, 14)}…</div>
              </div>
              <div style={{ textAlign: "right", fontSize: 12 }}>
                <b style={{ color: "#f6c66b" }}>DETECTED · belum terverifikasi</b>
                <div style={{ color: "var(--muted)", marginTop: 5 }}>WhatsApp: {event.whatsappStatus}</div>
              </div>
            </article>
          ))}
        </div>
        <button type="button" className="connection-config" disabled={loading || !token.trim()} onClick={loadEvents} style={{ marginTop: 12 }}>
          Refresh notifikasi
        </button>
      </section>

      <section className="surface glass" style={{ padding: 20, marginBottom: 14 }}>
        <h2 style={{ marginTop: 0 }}>Cara menghubungkan</h2>
        <div style={{ display: "grid", gap: 16, marginTop: 18 }}>
          {steps.map(([number, title, description]) => (
            <div key={number} style={{ display: "grid", gridTemplateColumns: "38px 1fr", gap: 12, alignItems: "start" }}>
              <span className="brand-mark" style={{ display: "grid", placeItems: "center" }}>{number}</span>
              <div><b>{title}</b><p style={{ color: "var(--muted)", margin: "5px 0 0", lineHeight: 1.6 }}>{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface glass" style={{ padding: 20, marginBottom: 14 }}>
        <h2 style={{ marginTop: 0 }}>Konfigurasi server Vercel</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Tambahkan variabel berikut di Vercel → Project Settings → Environment Variables. Token hanya disimpan di server dan aplikasi Android milikmu; jangan masukkan ke kode frontend atau GitHub.</p>
        <div className="notice" style={{ overflowWrap: "anywhere" }}>
          <b>GOPAY_CONNECTOR_TOKEN</b> — token acak rahasia untuk HP connector<br />
          <b>GOPAY_ANDROID_PACKAGE_IDS</b> — package ID aplikasi GoPay Merchant yang benar-benar terpasang<br />
          <b>AXYPAY_WHATSAPP_WEBHOOK_URL</b> — HTTPS endpoint bot WhatsApp milikmu<br />
          <b>AXYPAY_WHATSAPP_WEBHOOK_SECRET</b> — secret opsional untuk tanda tangan HMAC
        </div>
        <p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.6 }}>WhatsApp belum dikirim sampai endpoint bot dikonfigurasi. Format webhook Axypay tersedia di dokumentasi Android connector.</p>
      </section>

      <section className="surface glass" style={{ padding: 20 }}>
        <h2 style={{ marginTop: 0 }}>Batasan dan keamanan</h2>
        <ul style={{ color: "var(--muted)", lineHeight: 1.8, paddingLeft: 20 }}>
          <li>Tidak ada form login, OTP, PIN, atau password GoPay di Axypay.</li>
          <li>Connector hanya meneruskan notifikasi dari package ID yang diizinkan.</li>
          <li>Isi notifikasi mentah tidak disimpan; yang dicatat hanya nominal, waktu, dan identitas package sumber.</li>
          <li>Notifikasi Android bukan bukti settlement resmi. Jangan otomatis menambah saldo pelanggan hanya dari event DETECTED.</li>
          <li>HP harus online, notifikasi GoPay aktif, dan izin akses notifikasi tetap diberikan.</li>
        </ul>
      </section>
    </AppShell>
  );
}
