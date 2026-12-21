"use client";
import {useState} from "react";
import {AppShell,PageHeading} from "@/components/AppShell";
const integrations=[
 {name:"WhatsApp",tag:"BOT",icon:"◉",desc:"Hubungkan bot WhatsApp untuk notifikasi pembayaran dan aktivitas transaksi.",detail:"Integrasi melalui WhatsApp Business API atau penyedia bot."},
 {name:"Instagram",tag:"SOCIAL",icon:"◎",desc:"Siapkan integrasi Instagram untuk notifikasi dan kanal komunikasi bisnis.",detail:"Memerlukan akun profesional dan akses Meta API."},
 {name:"Discord",tag:"BOT",icon:"◈",desc:"Kirim notifikasi transaksi dan status pembayaran ke server Discord.",detail:"Menggunakan Discord bot atau webhook."},
 {name:"Telegram",tag:"BOT",icon:"➤",desc:"Terima notifikasi pembayaran, penarikan, dan aktivitas merchant.",detail:"Menggunakan Telegram Bot Token."},
 {name:"Webhook",tag:"DEVELOPER",icon:"⌁",desc:"Kirim event pembayaran dan penarikan ke server milikmu.",detail:"Endpoint webhook dan secret signature."},
 {name:"REST API",tag:"DEVELOPER",icon:"⌘",desc:"Integrasikan Axypay dengan website, aplikasi, atau sistem kasir.",detail:"API key dan dokumentasi integrasi."},\n {name:"Email",tag:"NOTIFICATION",icon:"✉",desc:"Kirim pemberitahuan pembayaran dan penarikan melalui email.",detail:"Alamat email penerima dan konfigurasi SMTP/provider email."},\n {name:"Google Sheets",tag:"AUTOMATION",icon:"▦",desc:"Sinkronkan catatan transaksi ke spreadsheet untuk laporan.",detail:"Memerlukan otorisasi Google dan backend sinkronisasi."}
];
export default function KoneksiPage(){
 const [expanded,setExpanded]=useState<string|null>(null);
 return <AppShell active="/koneksi">
  <PageHeading eyebrow="INTEGRATIONS / CONNECTIONS" title="Koneksi" description="Kelola kanal bot, media sosial, dan integrasi sistem Axypay."/>
  <div className="connection-banner surface glass"><div><span className="connection-banner-icon">⌁</span><div><b>Semua integrasi dalam satu tempat</b><p>Hubungkan kanal komunikasi dan sistem eksternal untuk otomatisasi aktivitas merchant.</p></div></div><span className="connection-count">8 INTEGRASI</span></div>
  <div className="connection-grid">{integrations.map(item=><section className="surface glass connection-card" key={item.name}><div className="connection-card-top"><span className="connection-icon">{item.icon}</span><span className="connection-tag">{item.tag}</span></div><h2>{item.name}</h2><p>{item.desc}</p><div className="connection-card-bottom"><span className="connection-status"><i/>Belum terhubung</span><button type="button" className="connection-config" onClick={()=>setExpanded(expanded===item.name?null:item.name)}>{expanded===item.name?"Tutup":"Detail"}</button></div>{expanded===item.name&&<div className="connection-detail"><b>Persiapan koneksi</b><span>{item.detail}</span><small>Penghubung akun dan sinkronisasi otomatis akan diaktifkan setelah kredensial serta layanan integrasi dikonfigurasi.</small></div>}</section>)}</div>
  <div className="notice connection-notice">Halaman ini merupakan pengaturan tampilan. Koneksi langsung ke WhatsApp, Instagram, Discord, Telegram, Webhook, dan REST API belum aktif sampai kredensial serta backend integrasi dipasang.</div>
 </AppShell>;
}
