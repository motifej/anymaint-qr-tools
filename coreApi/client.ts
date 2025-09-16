/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// For dev purposes, ensure API base is set.
if (!localStorage.getItem('_api_base')) {
    localStorage.setItem('_api_base', 'https://anymaint-backend-develop.anymaint.com');
}

// For dev purposes, ensure encryption phase is set.
if (!localStorage.getItem('_encryption_phase')) {
    localStorage.setItem('_encryption_phase', 'my-encryption-key');
}

// --- Error Handler ---
const handleApiError = async (response: Response, endpoint: string) => {
  // Don't auto-logout on 401 from login, as it's an expected "invalid credentials" error
  if (response.status === 401 && !endpoint.startsWith('login')) {
    const error = new Error('Your session has expired. Please return to the main application and log in again.');
    return Promise.reject(error);
  }

  let errorBody = 'Could not read error body.';
  try {
    errorBody = await response.text();
  } catch (e) {
    console.error(`[API] Failed to parse error body from ${endpoint}:`, e);
  }

  const error = new Error(`API Error: ${response.status} ${response.statusText}.`);
  // Attach body for further debugging if needed, but don't include in message to avoid huge error messages
  (error as any).body = errorBody;
  return Promise.reject(error);
};


// --- Core API Fetch Client ---
/**
 * A wrapper around fetch() to automatically handle API base URL, headers, and errors.
 * @param {string} endpoint - The API endpoint (e.g., 'events/history')
 * @param {object} options - Standard fetch options
 * @returns {Promise<any>} The JSON response from the API.
 */
export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = localStorage.getItem('_api_base') || '';
  const token = localStorage.getItem('_token');
  const company = localStorage.getItem('_company');
  const fullUrl =`${baseUrl}/api/${endpoint}`;
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Anymaint-Vibe': '1',
    'X-Anymaint': '1',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }
  if (company) {
    defaultHeaders['Company'] = company;
  }

  try {
    const response = await fetch(fullUrl, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });


    if (!response.ok) {
      return handleApiError(response, endpoint);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const responseText = await response.text();
      try {
        const jsonResponse = JSON.parse(responseText);
        return jsonResponse;
      } catch (jsonError) {
        throw new Error('Failed to parse JSON response from server.');
      }
    }

    const textResponse = await response.text();
    return textResponse;

  } catch (error) {
    throw error;
  }
};
