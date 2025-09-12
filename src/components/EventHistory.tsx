/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface Event {
  _id: string;
  tool?: { name?: string };
  status?: string;
  worker?: { username?: string };
  start: string;
  finish?: string;
}

interface EventHistoryProps {
  history: Event[];
  loading: boolean;
  error: string | null;
}

const EventHistory: React.FC<EventHistoryProps> = ({ history, loading, error }) => {
  if (loading) {
    return <p>Loading history...</p>;
  }

  if (error) {
    return <p>Error fetching history: {error}</p>;
  }

  if (!history || history.length === 0) {
    return <p>No history found for this launch date.</p>;
  }

  return (
    <div className="history-list">
      {history.map((event) => (
        <div key={event._id} className="event-card">
          <div className="event-card-header">
            <span className="event-card-title">{event.tool?.name || 'N/A'}</span>
            <span className={`event-status event-status-${event.status}`}>{event.status || 'unknown'}</span>
          </div>
          <div className="event-card-body">
              <p><strong>Worker:</strong> {event.worker?.username || 'N/A'}</p>
              <p><strong>Start:</strong> {new Date(event.start).toLocaleString()}</p>
              <p><strong>Finish:</strong> {event.finish ? new Date(event.finish).toLocaleString() : 'In Progress'}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventHistory;
