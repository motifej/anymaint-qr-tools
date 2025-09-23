/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface MainPageProps {
  onNavigate: (page: 'eventHistory') => void;
  params: Record<string, string> | null;
}

const MainPage: React.FC<MainPageProps> = ({ onNavigate, params }) => {
  return (
    <div>
      <h2 className="h4 text-center mb-2">Plugin Dashboard</h2>
       {params && Object.keys(params).length > 0 && (
        <div className="text-center text-muted mb-4 border-bottom pb-3">
          <p className="mb-2 small">Launched with parameters:</p>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-3">
            {Object.entries(params).map(([key, value]) => (
              <span key={key} className="badge bg-light text-dark">
                <span className="text-capitalize fw-normal">{key}:</span> <strong>{String(value)}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="list-group">
        <button
          type="button"
          className="list-group-item list-group-item-action d-flex justify-content-between align-items-center py-3"
          onClick={() => onNavigate('eventHistory')}
          aria-label="Navigate to Event History"
        >
          <div>
            <h5 className="mb-1">Event History</h5>
            <p className="mb-1 text-muted small">View the recent event history based on the launch date.</p>
          </div>
          <i className="fas fa-chevron-right" aria-hidden="true"></i>
        </button>
        {/* Future navigation items can be added here as new list-group-item buttons */}
      </div>
    </div>
  );
};

export default MainPage;
