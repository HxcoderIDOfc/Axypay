import Link from "next/link";
const menu = [
  ["Dashboard","/dashboard","▦"],["Sub Merchant","/sub-merchant","♙"],["Buat QRIS","/qris","▣"],["Penarikan","/penarikan","↗"],["Koneksi","/koneksi","⌁"],["GoPay Connector","/gopay-connector","◉"],["Webhook","/webhook","⌁"],["Transaksi","/transaksi","◷"],["API Key","/api-key","⌘"],["Pengaturan","/pengaturan","⚙"]
];
export function AppShell({children,active}:{children:React.ReactNode;active:string}) {
 return <div className="app-bg"><div className="ambient ambient-one"/><div className="ambient ambient-two"/>
 <aside className="sidebar glass">
  <Link href="/dashboard" className="brand"><span className="brand-mark">A</span><span>axy<span className="brand-light">pay</span><small>PAYMENT CONSOLE</small></span></Link>
  <div className="nav-label">MENU UTAMA</div><nav>{menu.map(([label,href,icon])=><Link key={href} href={href} className={active===href?"nav-link active":"nav-link"}><span className="nav-icon">{icon}</span>{label}{href==="/qris"&&<span className="nav-plus">+</span>}</Link>)}</nav>
  <div className="sidebar-bottom"><div className="secure-dot"/> Sistem terenkripsi <span className="version">v0.1.0</span></div>
 </aside>
 <main className="main-area"><header className="topbar glass"><div><span className="crumb">Axypay</span><span className="crumb-sep">/</span><b>{menu.find(x=>x[1]===active)?.[0]||"Dashboard"}</b></div><div className="top-actions"><span className="live-pill"><i/> Sistem aktif</span><div className="avatar">AX</div></div></header>
 <div className="content">{children}<footer className="page-footer">© {new Date().getFullYear()} Axynera · Axypay <span>Secure payment infrastructure</span></footer></div></main>
 <nav className="mobile-nav">{menu.slice(0,6).map(([label,href,icon])=><Link key={href} href={href} className={active===href?"mobile-active":""}><span>{icon}</span><small>{label}</small></Link>)}</nav>
 </div>
}
export function PageHeading({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:React.ReactNode}){return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>}
export function Metric({label,value,caption,icon}:{label:string;value:string;caption:string;icon:string}){return <div className="metric glass"><div className="metric-top"><span>{label}</span><b>{icon}</b></div><strong>{value}</strong><small>{caption}</small></div>}
