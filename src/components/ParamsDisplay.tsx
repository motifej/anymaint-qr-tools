/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface ParamsDisplayProps {
  params: Record<string, any> | null;
}

const ParamsDisplay: React.FC<ParamsDisplayProps> = ({ params }) => {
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

export default ParamsDisplay;
