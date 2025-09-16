/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import api from './api';
import { EventHistory, ParamsDisplay } from './components';
import { EventAuditTrailData } from '../api.types/models'

function App({ params: propParams }: { params?: any }) {
  const [params, setParams] = useState(null);
  const [history, setHistory] = useState<EventAuditTrailData[]>([] as EventAuditTrailData[]);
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

  return (
    <div className="display-container">
      <ParamsDisplay params={params} />
      <h2 className="history-title">Event History</h2>
      <EventHistory history={history} loading={loadingHistory} error={error} />
    </div>
  );
}

export default App;
