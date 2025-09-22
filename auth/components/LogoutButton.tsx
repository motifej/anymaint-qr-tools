/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface LogoutButtonProps {
  onLogout: () => void;
}

const LogoutButton = ({ onLogout }: LogoutButtonProps) => {
  const buttonStyle: React.CSSProperties = {
    position: 'fixed',
    top: '1rem',
    right: '1rem',
    zIndex: 1050,
  };

  return (
    <button
      onClick={onLogout}
      className="btn btn-sm btn-outline-danger d-flex align-items-center gap-2"
      style={buttonStyle}
      aria-label="Logout"
    >
      <i className="fas fa-sign-out-alt" aria-hidden="true"></i>
      <span>Logout</span>
    </button>
  );
};

export default LogoutButton;