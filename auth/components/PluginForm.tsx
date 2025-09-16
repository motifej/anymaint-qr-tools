/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import FormContainer from './FormContainer';

function PluginForm({ onLaunch }) {
  const [toolId, setToolId] = useState('');
  const today = new Date();
  const displayDate = today.toLocaleDateString('en-GB'); // dd/mm/yyyy for display
  const queryDate = today.toISOString().split('T')[0]; // YYYY-MM-DD for URL param

  const handleLaunch = (e) => {
    e.preventDefault();
    onLaunch({ launchDate: queryDate, toolId });
  };

  return (
    <FormContainer title="Plugin Launcher" onSubmit={handleLaunch}>
      <div className="mb-3">
        <label htmlFor="launchDate" className="form-label">Launch Date</label>
        <input
          type="text"
          id="launchDate"
          name="launchDate"
          value={displayDate}
          readOnly
          aria-label="Launch Date"
          className="form-control"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="toolId" className="form-label">Tool ID</label>
        <input
          type="text"
          id="toolId"
          name="toolId"
          placeholder="Enter tool ID"
          aria-label="Tool ID"
          value={toolId}
          onChange={(e) => setToolId(e.target.value)}
          className="form-control"
        />
      </div>
      <button type="submit" className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14.43 5.92999L20.5 12L14.43 18.07" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3.5 12H20.33" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Launch
      </button>
    </FormContainer>
  );
}

export default PluginForm;
