/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import api from '../api';

function App({ params: propParams }: { params?: any }) {
  const [params, setParams] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let currentParams;
    if (propParams) {
      // In dev mode, AuthModule provides params via props.
      currentParams = propParams;
      setParams(propParams);
    } else {
      // In production, parse params from the URL.
      const searchParams = new URLSearchParams(window.location.search);
      const paramsObject = {};
      for (const [key, value] of searchParams.entries()) {
        paramsObject[key] = value;
      }
      currentParams = paramsObject;
      setParams(paramsObject);
    }

    if (currentParams?.launchDate) {
      const fetchHistory = async () => {
        setLoadingHistory(true);
        setError(null);
        try {
          const data = await api.eventHistory.getEventsHistory(currentParams.launchDate);
          setHistory(Array.isArray(data) ? data : []);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoadingHistory(false);
        }
      };
      fetchHistory();
    }
  }, [propParams]);

  const renderParams = () => {
    if (!params || Object.keys(params).length === 0) {
      return null;
    }
    return (
      <>
        <h2>Plugin Query Parameters</h2>
        <div className="params-list">
          {Object.entries(params).map(([key, value]: [string, any]) => (
            <div className="param-card" key={key}>
              <span className="param-key">{key}:</span>
              <span className="param-value">{String(value)}</span>
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderHistory = () => {
    if (loadingHistory) {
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
        {history.map((event: any) => (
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
  }

  return (
    <div className="display-container">
      {renderParams()}
      <h2 className="history-title">Event History</h2>
      {renderHistory()}
    </div>
  );
}

export default App;