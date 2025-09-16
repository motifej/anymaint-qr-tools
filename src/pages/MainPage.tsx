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
  const displayDate = params?.launchDate ? new Date(params.launchDate).toLocaleDateString() : 'N/A';

  return (
    <div>
      <h2 className="h4 text-center mb-2">Plugin Dashboard</h2>
      {params && (
        <p className="text-center text-muted mb-4">
          Tool ID: <strong>{params.toolId || 'N/A'}</strong> | Launch Date: <strong>{displayDate}</strong>
        </p>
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
            <p className="mb-1 text-muted small">View the recent event history for the launched tool.</p>
          </div>
          <i className="fas fa-chevron-right" aria-hidden="true"></i>
        </button>
        {/* Future navigation items can be added here as new list-group-item buttons */}
      </div>
    </div>
  );
};

export default MainPage;