/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

function FormContainer({ title, children, onSubmit }) {
  return (
    <div className="form-container">
      {title && <h2>{title}</h2>}
      <form onSubmit={onSubmit}>
        {children}
      </form>
    </div>
  );
}

export default FormContainer;
