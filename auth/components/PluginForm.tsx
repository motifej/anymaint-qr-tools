/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import FormContainer from './FormContainer';

function PluginForm({ pluginName, onLaunch }) {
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
      <div className="form-group">
        <label htmlFor="pluginName">Plugin Name</label>
        <input
          type="text"
          id="pluginName"
          name="pluginName"
          aria-label="Plugin Name"
          value={pluginName}
          readOnly
        />
      </div>
      <div className="form-group">
        <label htmlFor="launchDate">Launch Date</label>
        <input
          type="text"
          id="launchDate"
          name="launchDate"
          value={displayDate}
          readOnly
          aria-label="Launch Date"
        />
      </div>
      <div className="form-group">
        <label htmlFor="toolId">Tool ID</label>
        <input
          type="text"
          id="toolId"
          name="toolId"
          placeholder="Enter tool ID"
          aria-label="Tool ID"
          value={toolId}
          onChange={(e) => setToolId(e.target.value)}
        />
      </div>
      <button type="submit" className="launch-button">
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
