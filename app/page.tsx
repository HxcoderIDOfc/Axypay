export default function Home() {
  return (
    <main className="shell">
      <section className="panel">
        <div className="eyebrow">AXYNERA / PAYMENT INFRASTRUCTURE</div>
        <h1>AxyPay</h1>
        <p className="lead">Payment API, made simple.</p>
        <div className="status"><span /> Core service initialized</div>
        <p className="muted">This project is being prepared. Payment channels will appear after official provider credentials and webhook verification are configured.</p>
        <a href="/api/health">Check API health →</a>
      </section>
      <footer>© {new Date().getFullYear()} Axynera · AxyPay</footer>
    </main>
  );
}
