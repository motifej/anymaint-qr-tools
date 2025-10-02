/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import api from './api';
import { EventHistory, MainPage } from './pages';
import { EventData } from '@/interfaces/api/events';
import { Footer, Header } from './components';

type Page = 'main' | 'eventHistory';

function App({ params: propParams }: { params?: Record<string, string> }) {
  const [params, setParams] = useState<Record<string, string> | null>(null);
  const [history, setHistory] = useState<EventData[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('main');

  useEffect(() => {
    let currentParams: Record<string, string> | undefined | null;
    if (propParams) {
      // In dev mode, AuthModule provides params via props.
      currentParams = propParams;
      setParams(propParams);
    } else {
      // In production, parse params from the URL.
      const searchParams = new URLSearchParams(window.location.search);
      const paramsObject: Record<string, string> = {};
      for (const [key, value] of searchParams.entries()) {
        paramsObject[key] = value;
      }
      currentParams = paramsObject;
      setParams(paramsObject);
    }

    if (currentParams?.launchdate) {
      const fetchHistory = async () => {
        setLoadingHistory(true);
        setError(null);
        try {
          const data = await api.eventHistory.getEventsHistory(currentParams.launchdate);
          setHistory(Array.isArray(data) ? data : []);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoadingHistory(false);
        }
      };
      fetchHistory();
    }
  }, [propParams]);

  const renderContent = () => {
    switch (currentPage) {
      case 'eventHistory':
        return (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 mb-0">Event History</h2>
              <button className="btn btn-sm btn-outline-secondary w-250" onClick={() => setCurrentPage('main')}>
                &larr; Back to Dashboard
              </button>
            </div>
            <EventHistory history={history} loading={loadingHistory} error={error} />
          </>
        );
      case 'main':
      default:
        return <MainPage onNavigate={setCurrentPage} params={params} />;
    }
  };


  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="container py-4" style={{ marginTop: '64px' }}>
        <div className="card shadow-sm mx-auto">
          <div className="card-body">
            {renderContent()}
          </div>
        </div>
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;