/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface FormContainerProps {
  title?: string;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}


function FormContainer({ title, children, onSubmit }: FormContainerProps) {
  return (
    <div className="container d-flex justify-content-center align-items-center py-4">
      <div className="card shadow-sm w-100" style={{ maxWidth: 420 }}>
        <div className="card-body">
          {title && <h2 className="h4 text-center mb-4">{title}</h2>}
          <form onSubmit={onSubmit}>
            {children}
          </form>
        </div>
      </div>
    </div>
  );
}

export default FormContainer;
