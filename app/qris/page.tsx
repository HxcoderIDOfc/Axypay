"use client";
import { useEffect, useState } from "react";
import { AppShell, PageHeading } from "@/components/AppShell";
export default function QrisPage(){
 const [payer,setPayer]=useState<"merchant"|"buyer">("merchant");
 const [amount,setAmount]=useState(""); const [note,setNote]=useState("");
 const [merchants,setMerchants]=useState<string[]>([]); const [merchant,setMerchant]=useState("");
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("axypay-submerchants")||"[]");if(Array.isArray(saved)){setMerchants(saved);setMerchant(saved[0]||"");}}catch{}},[]);
 const money=amount&&Number(amount)>0?new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(amount)):"Rp 0";
 return <AppShell active="/qris"><PageHeading eyebrow="PAYMENT / QRIS" title="Buat QRIS" description="Buat permintaan pembayaran dan tentukan siapa yang menanggung biaya transaksi."/>
 <div className="qris-layout"><section className="form-card glass qris-form">
 <div className="qris-heading"><span>▣</span><div><h2>Detail pembayaran</h2><p>Masukkan nominal yang ingin dibayar pelanggan.</p></div></div>
 <div className="form-row"><label htmlFor="qris-amount">Nominal pembayaran (IDR)</label><div className="amount-input"><b>Rp</b><input id="qris-amount" type="number" min="1" inputMode="numeric" placeholder="Contoh: 10000" value={amount} onChange={e=>setAmount(e.target.value)}/></div></div>
 <div className="form-row"><label htmlFor="qris-submerchant">Sub merchant / Nama toko</label><select id="qris-submerchant" value={merchant} onChange={e=>setMerchant(e.target.value)}><option value="">Pilih nama toko</option>{merchants.map(name=><option key={name} value={name}>{name}</option>)}</select><small className="field-hint">Nama toko diambil dari daftar Sub Merchant. <a href="/sub-merchant">Kelola daftar</a></small></div>
 <div className="form-row"><label htmlFor="qris-note">Catatan transaksi <small>OPSIONAL</small></label><input id="qris-note" placeholder="Contoh: Pembayaran pesanan #123" value={note} onChange={e=>setNote(e.target.value)}/></div>
 <div className="qris-divider"/><div className="qris-heading"><span>◈</span><div><h2>Biaya transaksi</h2><p>Pilih pihak yang menanggung biaya layanan QRIS.</p></div></div>
 <div className="fee-options">
 <button type="button" aria-pressed={payer==="merchant"} className={payer==="merchant"?"fee-option selected":"fee-option"} onClick={()=>setPayer("merchant")}><i>{payer==="merchant"?"✓":""}</i><span><b>Ditanggung merchant</b><small>Biaya dipotong dari saldo yang diterima toko.</small></span><em>Merchant</em></button>
 <button type="button" aria-pressed={payer==="buyer"} className={payer==="buyer"?"fee-option selected":"fee-option"} onClick={()=>setPayer("buyer")}><i>{payer==="buyer"?"✓":""}</i><span><b>Ditanggung pembeli</b><small>Biaya ditambahkan ke total pembayaran pelanggan.</small></span><em>Buyer</em></button></div>
 <div className="fee-note">ⓘ　{payer==="merchant"?"Pelanggan membayar nominal yang dimasukkan. Biaya provider mengurangi dana bersih merchant.":"Pelanggan membayar nominal ditambah biaya transaksi, jika penyedia QRIS mendukung pembebanan biaya kepada pembeli."}</div>
 <button type="button" className="primary-btn qris-submit" disabled title="Aktif setelah provider QRIS terhubung">QRIS belum tersedia</button>
 <div className="notice">Mode persiapan: pilihan penanggung biaya sudah tersedia, tetapi pembuatan QRIS belum aktif sampai provider resmi diintegrasikan. Tarif mengikuti ketentuan provider.</div>
 </section>
 <aside className="qris-summary glass"><div className="summary-head">PREVIEW PEMBAYARAN <b>QRIS</b></div><div className="summary-amount"><small>Nominal tagihan</small><strong>{money}</strong></div><div className="summary-row"><span>Sub merchant</span><b>{merchant||"Belum dipilih"}</b></div><div className="summary-row"><span>Catatan</span><b>{note.trim()||"—"}</b></div><div className="summary-row"><span>Biaya ditanggung</span><b>{payer==="merchant"?"Merchant":"Pembeli"}</b></div><div className="summary-row"><span>Biaya provider</span><b className="pending">Menunggu integrasi</b></div><div className="summary-total"><span>Total QRIS</span><b>{money}</b></div><p className="summary-caption">Total akhir dapat berubah sesuai tarif dan dukungan fitur penyedia QRIS.</p><div className="summary-security">◇　Pembayaran diproses melalui penyedia resmi setelah integrasi aktif.</div></aside></div></AppShell>
}