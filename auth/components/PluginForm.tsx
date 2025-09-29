/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import FormContainer from './FormContainer';
import formConfig from '../../link-parameters.ts';
import { excelFileToJson } from '../../src/utils/excel';
import { idbSet } from '../../src/utils/idb';

interface PluginFormProps {
    onLaunch: (params: { [key: string]: string | boolean }) => void;
}

// --- Component ---
function PluginForm({ onLaunch }: PluginFormProps) {
  const [formData, setFormData] = useState<{ [key: string]: string | boolean | File | null }>({});
  const [excelKey, setExcelKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    try {
      if (!formConfig || !formConfig.fields || !Array.isArray(formConfig.fields)) {
        throw new Error('Invalid configuration: "fields" array is missing or not an array.');
      }

      const initialData: { [key: string]: string | boolean | File | null } = {};
      formConfig.fields.forEach((field) => {
        if (field.type === 'checkbox') {
          initialData[field.name] = false;
        } else if (field.type === 'file') {
          initialData[field.name] = null;
        } else if (field.type === 'date') {
          initialData[field.name] = new Date().toISOString().split('T')[0];
        } else {
          initialData[field.name] = field.defaultValue || '';
        }
      });
      setFormData(initialData);

    } catch (err) {
      setError('Could not load or parse link-parameters.json. Please ensure the file exists, is valid JSON, and has a "fields" array. Feel free to ask me for help creating a valid file.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (type === 'file') {
      const files = (e.target as HTMLInputElement).files;
      const file = files && files[0] ? files[0] : null;
      setFormData(prev => ({ ...prev, [name]: file }));
      if (file) {
        const key = `excel:${file.name}:${file.size}:${file.lastModified}`;
        try {
          const json = await excelFileToJson(file);
          await idbSet(key, json);
          setExcelKey(key);
          console.log('Excel stored in IDB under key:', key);
        } catch (err) {
          console.error('Failed to parse/store Excel file', err);
        }
      } else {
        setExcelKey(null);
      }
      return;
    }
    const isCheckbox = type === 'checkbox';
    const inputValue = isCheckbox ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: inputValue }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const plainParams: { [key: string]: string | boolean } = {};
    Object.entries(formData).forEach(([k, v]) => {
      if (v instanceof File || v === null) return;
      plainParams[k] = v as (string | boolean);
    });
    if (excelKey) {
      plainParams['excelKey'] = excelKey;
    }
    onLaunch(plainParams);
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      required: field.required,
      className: "form-control",
      placeholder: field.placeholder || '',
    };

    switch (field.type) {
      case 'select':
        return (
          <select {...commonProps} value={String(formData[field.name] || '')} onChange={handleChange}>
            <option value="" disabled>{field.placeholder || 'Select an option'}</option>
            {field.options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        );
      case 'checkbox':
        return (
          <div className="form-check">
            <input
              id={field.name}
              name={field.name}
              type="checkbox"
              checked={Boolean(formData[field.name])}
              onChange={handleChange}
              required={field.required}
              className="form-check-input"
            />
            <label htmlFor={field.name} className="form-check-label">{field.label}</label>
          </div>
        );
      case 'file':
        return (
          <input
            {...commonProps}
            type="file"
            onChange={handleChange}
            accept={field.accept || '.xlsx,.xls'}
          />
        );
      default: // text, date, email
        return (
            <input
                {...commonProps}
                type={field.type}
                value={String(formData[field.name] || '')}
                onChange={handleChange}
                minLength={field.minLength}
            />
        );
    }
  };

  if (loading) return <div className="loading-container">Loading form...</div>;
  if (error) return <div className="container py-4"><div className="alert alert-danger" role="alert">{error}</div></div>;

  return (
    <FormContainer title={formConfig?.title || "Plugin Launcher"} onSubmit={handleSubmit}>
      {formConfig?.fields.map(field => (
        <div key={field.name} className={field.type === 'checkbox' ? 'mb-3' : 'mb-3'}>
           {field.type !== 'checkbox' && <label htmlFor={field.name} className="form-label">{field.label}</label>}
           {renderField(field)}
        </div>
      ))}
      <button type="submit" className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center gap-2 mt-4">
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
