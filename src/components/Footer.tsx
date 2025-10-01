import React from "react";

export default function Footer() {
  return (
    <footer className="footer-bar py-3 mt-auto">
      <div className="container d-flex justify-content-between">
        <span>© {new Date().getFullYear()} Anymaint</span>
        <span className="small text-muted">v1</span>
      </div>
    </footer>
  );
}
