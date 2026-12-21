"use client";
import {useEffect,useState} from "react";
import {AppShell,PageHeading} from "@/components/AppShell";

type Destination={id:string;type:"Bank"|"E-Wallet";provider:string;holder:string;number:string;status:"Menunggu verifikasi"|"Disetujui"|"Ditolak";createdAt:string};
const banks=["BCA","BRI","BNI","Mandiri","BSI","CIMB Niaga","Permata","Danamon","Bank Jago","SeaBank","Bank lainnya"];
const wallets=["DANA","GoPay","OVO","ShopeePay","LinkAja","AstraPay","E-Wallet lainnya"];
export default function Page(){
 const [type,setType]=useState<"Bank"|"E-Wallet">("Bank");
 const [provider,setProvider]=useState("BCA");
 const [holder,setHolder]=useState("");
 const [number,setNumber]=useState("");
 const [items,setItems]=useState<Destination[]>([]);
 const [ready,setReady]=useState(false);
 const [error,setError]=useState("");
 useEffect(()=>{try{const raw=localStorage.getItem("axypay-withdraw-destinations");const parsed=raw?JSON.parse(raw):[];if(Array.isArray(parsed))setItems(parsed);}catch{setError("Data rekening tidak dapat dibaca.");}setReady(true);},[]);
 function changeType(next:"Bank"|"E-Wallet"){setType(next);setProvider(next==="Bank"?"BCA":"DANA");}
 function submit(){
  const cleanHolder=holder.trim(),cleanNumber=number.trim();
  if(!cleanHolder||!cleanNumber){setError("Nama pemilik dan nomor rekening/e-wallet wajib diisi.");return;}
  if(items.some(x=>x.number===cleanNumber&&x.provider===provider)){setError("Tujuan penarikan ini sudah pernah didaftarkan.");return;}
  const next:Destination[]=[{id:Date.now().toString(),type,provider,holder:cleanHolder,number:cleanNumber,status:"Menunggu verifikasi",createdAt:new Date().toISOString()},...items];
  try{localStorage.setItem("axypay-withdraw-destinations",JSON.stringify(next));setItems(next);setHolder("");setNumber("");setError("");}
  catch{setError("Gagal menyimpan data. Coba lagi.");}
 }
 return <AppShell active="/penarikan">
  <PageHeading eyebrow="WALLET / WITHDRAWAL" title="Penarikan" description="Daftarkan rekening bank atau e-wallet sebagai tujuan pencairan saldo."/>
  <div className="withdraw-layout">
   <section className="surface glass withdraw-card">
    <div className="qris-heading"><span>↗</span><div><h2>Daftarkan tujuan penarikan</h2><p>Tujuan harus diverifikasi sebelum dapat digunakan.</p></div></div>
    <div className="withdraw-tabs"><button type="button" className={type==="Bank"?"selected":""} onClick={()=>changeType("Bank")}>Rekening bank</button><button type="button" className={type==="E-Wallet"?"selected":""} onClick={()=>changeType("E-Wallet")}>E-wallet</button></div>
    <div className="form-row"><label>{type==="Bank"?"Nama bank":"Penyedia e-wallet"}</label><select value={provider} onChange={e=>setProvider(e.target.value)}>{(type==="Bank"?banks:wallets).map(x=><option key={x}>{x}</option>)}</select></div>
    <div className="form-row"><label>Nama pemilik rekening</label><input value={holder} onChange={e=>setHolder(e.target.value)} placeholder="Sesuai nama pada rekening"/></div>
    <div className="form-row"><label>{type==="Bank"?"Nomor rekening":"Nomor HP / akun e-wallet"}</label><input inputMode="numeric" value={number} onChange={e=>setNumber(e.target.value)} placeholder={type==="Bank"?"Masukkan nomor rekening":"Masukkan nomor e-wallet"}/></div>
    <button className="primary-btn" type="button" onClick={submit} disabled={!ready||!holder.trim()||!number.trim()}>Kirim untuk verifikasi</button>
    {error&&<div className="submerchant-error" role="alert">{error}</div>}
    <div className="withdraw-notice"><b>Estimasi verifikasi: 1×24 jam</b><span>Setelah dikirim, data akan berstatus menunggu verifikasi. Pastikan nama pemilik dan nomor tujuan sudah benar.</span></div>
   </section>
   <section className="surface glass withdraw-card">
    <div className="submerchant-list-head"><div><h2>Tujuan penarikan</h2><p>{ready?items.length:0} rekening / e-wallet terdaftar</p></div><span>DESTINASI</span></div>
    {!ready?<div className="empty-state">Memuat data...</div>:items.length===0?<div className="empty-state"><div className="empty-icon">⌁</div>Belum ada rekening atau e-wallet terdaftar.</div>:<div className="submerchant-list">{items.map(item=><div className="withdraw-destination" key={item.id}><div className="destination-icon">{item.type==="Bank"?"▤":"◉"}</div><div className="destination-info"><b>{item.provider}</b><small>{item.holder} · {item.number}</small></div><span className={"verification-status "+(item.status==="Disetujui"?"approved":item.status==="Ditolak"?"rejected":"pending")}>{item.status}</span></div>)}</div>}
   </section>
  </div>
  <div className="notice withdraw-footnote">Pendaftaran saat ini disimpan sebagai data tampilan pada browser ini. Pemeriksaan identitas, persetujuan admin, dan pencairan dana belum tersambung ke backend/provider.</div>
 </AppShell>;
}
