"use client";

import { AppShell, PageHeading } from "@/components/AppShell";

const steps = [
  ["01", "Siapkan HP Android khusus", "Pasang aplikasi Axypay Connector pada HP yang menerima notifikasi GoPay Merchant."],
  ["02", "Aktifkan akses notifikasi", "Di Android, izinkan Axypay Connector membaca notifikasi. Login GoPay tetap dilakukan di aplikasi GoPay resmi."],
  ["03", "Isi konfigurasi connector", "Masukkan URL Axypay, token connector, dan package ID aplikasi GoPay Merchant yang terpasang."],
  ["04", "Uji notifikasi", "Lakukan transaksi uji. Axypay akan mencatat notifikasi sebagai DETECTED, bukan pembayaran terverifikasi."],
];

export default function GoPayConnectorPage() {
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
