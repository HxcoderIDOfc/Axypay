"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {AppShell,PageHeading,Metric} from "@/components/AppShell";
export default function Dashboard(){
 const [merchants,setMerchants]=useState<string[]>([]);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("axypay-submerchants")||"[]");if(Array.isArray(saved))setMerchants(saved.filter(x=>typeof x==="string"));}catch{}},[]);
 return <AppShell active="/dashboard">
  <PageHeading eyebrow="OVERVIEW / AXYNERA" title="Dashboard" description="Pantau aktivitas pembayaran, saldo, dan sub merchant AxyPay kamu."/>
  <div className="metric-grid"><Metric label="Saldo tersedia" value="Rp 0" caption="Saldo akun" icon="◈"/><Metric label="Total transaksi" value="0" caption="Seluruh transaksi" icon="▤"/><Metric label="Pembayaran berhasil" value="0" caption="Transaksi sukses" icon="✓"/><Metric label="Penarikan" value="Rp 0" caption="Total penarikan" icon="↗"/></div>
  <div className="section-grid">
   <section className="surface glass"><h2>Aktivitas transaksi</h2><p>Ringkasan transaksi pembayaran terbaru.</p><div className="empty-state"><div className="empty-icon">◷</div>Belum ada transaksi untuk ditampilkan</div></section>
   <section className="surface glass"><h2>Akses cepat</h2><p>Kelola layanan pembayaran kamu.</p><div className="quick-grid"><a className="quick-link" href="/sub-merchant"><span>♙</span>Sub Merchant</a><a className="quick-link" href="/qris"><span>▣</span>Buat QRIS</a><a className="quick-link" href="/penarikan"><span>↗</span>Penarikan</a><a className="quick-link" href="/webhook"><span>⌁</span>Webhook</a><a className="quick-link" href="/api-key"><span>⌘</span>API Key</a></div></section>
  </div>
  <section className="surface glass" style={{marginTop:12}}>
   <div className="submerchant-list-head"><div><h2>Sub Merchant</h2><p>Kelola beberapa toko atau brand dari satu akun AxyPay.</p></div><Link href="/sub-merchant" className="primary-btn">+ Kelola Sub Merchant</Link></div>
   <div className="submerchant-list">
    {merchants.length===0?<div className="empty-state"><div className="empty-icon">♙</div>Belum ada toko terdaftar. Tambahkan sub merchant pertama kamu.</div>:merchants.slice(0,4).map((name,i)=><div className="submerchant-item" key={name}><span className="store-avatar">店</span><div><b>{name}</b><small>Sub merchant #{String(i+1).padStart(2,"0")}</small></div><Link href="/qris">Buat QRIS →</Link></div>)}
   </div>
   {merchants.length>4&&<p className="field-hint">Menampilkan 4 dari {merchants.length} sub merchant terdaftar.</p>}
  </section>
 </AppShell>;
}
