import Link from "next/link";

export default function RegisterPage() {
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#070b13",color:"#f5f8ff",fontFamily:"Inter,Arial,sans-serif"}}>
      <section className="glass" style={{width:"100%",maxWidth:440,padding:30,borderRadius:22}}>
        <Link href="/" className="brand" style={{padding:"0 0 24px"}}><span className="brand-mark">A</span><span>axy<span className="brand-light">pay</span><small>PAYMENT CONSOLE</small></span></Link>
        <div className="eyebrow">ACCOUNT / SIGN UP</div>
        <h1 style={{fontSize:30,margin:"10px 0"}}>Buat akun Axypay</h1>
        <p style={{color:"#9aa9bd",fontSize:13,lineHeight:1.8}}>Pendaftaran belum dibuka. Kami sedang menyiapkan autentikasi, penyimpanan akun, verifikasi email, dan perlindungan akses sebelum menerima data pengguna.</p>
        <div className="notice" style={{margin:"22px 0"}}>Form pendaftaran akan diaktifkan setelah database dan sistem autentikasi siap. Data pribadi tidak perlu dikirim melalui halaman sementara.</div>
        <Link href="/" className="primary-btn" style={{display:"inline-flex"}}>Kembali ke beranda</Link>
        <p style={{fontSize:11,color:"#8998ad",marginTop:22}}>Sudah punya akun? <Link href="/login" style={{color:"#b7d2fa"}}>Lihat status login</Link></p>
      </section>
    </main>
  );
}
