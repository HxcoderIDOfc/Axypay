import Link from "next/link";

export default function LoginPage() {
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#070b13",color:"#f5f8ff",fontFamily:"Inter,Arial,sans-serif"}}>
      <section className="glass" style={{width:"100%",maxWidth:440,padding:30,borderRadius:22}}>
        <Link href="/" className="brand" style={{padding:"0 0 24px"}}><span className="brand-mark">A</span><span>axy<span className="brand-light">pay</span><small>PAYMENT CONSOLE</small></span></Link>
        <div className="eyebrow">ACCOUNT / SIGN IN</div>
        <h1 style={{fontSize:30,margin:"10px 0"}}>Masuk ke Axypay</h1>
        <p style={{color:"#9aa9bd",fontSize:13,lineHeight:1.8}}>Akses akun belum diaktifkan. Sistem autentikasi dan database sedang disiapkan agar login tidak hanya menjadi tampilan tanpa perlindungan.</p>
        <div className="notice" style={{margin:"22px 0"}}>Login sementara belum tersedia. Jangan masukkan password atau data rahasia pada halaman yang belum aktif.</div>
        <Link href="/" className="primary-btn" style={{display:"inline-flex"}}>Kembali ke beranda</Link>
        <p style={{fontSize:11,color:"#8998ad",marginTop:22}}>Belum punya akun? <Link href="/register" style={{color:"#b7d2fa"}}>Lihat status pendaftaran</Link></p>
      </section>
    </main>
  );
}
