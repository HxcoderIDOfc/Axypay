"use client";
import {useEffect,useState} from "react";
import {AppShell,PageHeading} from "@/components/AppShell";

export default function SubMerchantPage(){
 const [names,setNames]=useState<string[]>([]);
 const [name,setName]=useState("");
 const [ready,setReady]=useState(false);
 const [error,setError]=useState("");

 useEffect(()=>{
  try{
   const raw=localStorage.getItem("axypay-submerchants");
   const value=raw?JSON.parse(raw):[];
   if(Array.isArray(value))setNames(value.filter((item):item is string=>typeof item==="string"));
  }catch{
   setError("Data Sub Merchant tidak bisa dibaca. Coba muat ulang halaman.");
  }
  setReady(true);
 },[]);

 function save(next:string[]){
  try{
   localStorage.setItem("axypay-submerchants",JSON.stringify(next));
   setNames(next);
   setError("");
   return true;
  }catch{
   setError("Gagal menyimpan data di browser. Periksa ruang penyimpanan atau pengaturan browser.");
   return false;
  }
 }
 function add(){
  const clean=name.trim();
  if(!clean){setError("Nama sub merchant wajib diisi.");return;}
  if(names.some(item=>item.toLowerCase()===clean.toLowerCase())){setError("Nama sub merchant tersebut sudah terdaftar.");return;}
  if(save([...names,clean]))setName("");
 }
 return <AppShell active="/sub-merchant">
  <PageHeading eyebrow="BUSINESS / SUB MERCHANT" title="Sub Merchant" description="Daftarkan nama toko atau brand yang akan digunakan saat membuat QRIS."/>
  <div className="submerchant-layout">
   <section className="surface glass submerchant-card">
    <div className="qris-heading"><span>♙</span><div><h2>Daftarkan toko</h2><p>Contoh format nama: AxyPay - AxyneraStore.</p></div></div>
    <div className="form-row"><label htmlFor="sub-name">Nama sub merchant</label><input id="sub-name" value={name} onChange={event=>{setName(event.target.value);setError("");}} onKeyDown={event=>{if(event.key==="Enter")add();}} placeholder="Contoh: AxyPay - AxyneraStore"/></div>
    <button className="primary-btn" type="button" onClick={add} disabled={!ready||!name.trim()}>+ Tambahkan toko</button>
    {error&&<div className="submerchant-error" role="alert">{error}</div>}
    <div className="submerchant-note">Nama yang didaftarkan akan muncul sebagai pilihan pada form Buat QRIS.</div>
   </section>
   <section className="surface glass submerchant-card">
    <div className="submerchant-list-head"><div><h2>Daftar sub merchant</h2><p>{ready?names.length:0} nama toko terdaftar di browser ini.</p></div><span>STORE LIST</span></div>
    {!ready?<div className="empty-state">Memuat daftar...</div>:names.length===0?<div className="empty-state"><div className="empty-icon">♙</div>Belum ada sub merchant. Tambahkan nama toko pertama kamu.</div>:<div className="submerchant-list">{names.map((item,index)=><div className="submerchant-item" key={item}><span className="store-avatar">店</span><div><b>{item}</b><small>Sub merchant #{String(index+1).padStart(2,"0")}</small></div><button type="button" onClick={()=>save(names.filter(value=>value!==item))} aria-label={"Hapus "+item}>Hapus</button></div>)}</div>}
   </section>
  </div>
 </AppShell>;
}
