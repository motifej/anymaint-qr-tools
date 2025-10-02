import React from "react";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="header-bar p-2 fixed-top shadow-sm">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <Logo width={140} height={40} />
          </div>
        </div>
      </div>
    </header>
  );
}
