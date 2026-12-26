import { BrandMark } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <BrandMark />
        <p>Data analysis, dashboards &amp; KPI reporting.</p>
        <a className="footer-admin" href="/admin/login">Admin</a>
        <p className="footer-meta">© {new Date().getFullYear()} Sigma Analytics</p>
      </div>
    </footer>
  );
}
