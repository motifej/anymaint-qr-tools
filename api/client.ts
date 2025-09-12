/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// For dev purposes, ensure API base is set.
if (!localStorage.getItem('_api_base')) {
    localStorage.setItem('_api_base', 'https://anymaint-backend-develop.anymaint.com');
    // localStorage.setItem('_api_base', 'https://918402d5377d.ngrok-free.app');
}

// --- Error Handler ---
const handleApiError = async (response: Response, endpoint: string) => {
  // Don't auto-logout on 401 from login, as it's an expected "invalid credentials" error
  if (response.status === 401 && !endpoint.startsWith('login')) {
    console.error('Authentication error. Logging out.');
    localStorage.removeItem('_token');
    window.location.reload();
    console.warn('Session expired. Please log in again.');
  }

  let errorBody = 'Could not read error body.';
  try {
    errorBody = await response.text();
    console.error(`[API] Error body from ${endpoint}:`, errorBody);
  } catch (e) {
    console.error(`[API] Failed to parse error body from ${endpoint}:`, e);
  }

  const error = new Error(`API Error: ${response.status} ${response.statusText}.`);
  // Attach body for further debugging if needed, but don't include in message to avoid huge error messages
  (error as any).body = errorBody;
  console.error('[API] Rejecting with error:', error);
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

  console.log(`[API] Making request to: ${endpoint}`, {
    method: options.method || 'GET',
    body: options.body ? JSON.parse(options.body as string) : 'No body',
  });

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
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

    console.log(`[API] Response from ${endpoint}: Status ${response.status}`);

    if (!response.ok) {
      console.error(`[API] Response not OK (${response.status}) for ${endpoint}.`);
      return handleApiError(response, endpoint);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const responseText = await response.text();
      try {
        const jsonResponse = JSON.parse(responseText);
        console.log(`[API] Parsed JSON response from ${endpoint}:`, jsonResponse);
        return jsonResponse;
      } catch (jsonError) {
        console.error(`[API] Failed to parse JSON from ${endpoint}:`, jsonError);
        console.error(`[API] Response text that failed JSON parsing:`, responseText);
        throw new Error('Failed to parse JSON response from server.');
      }
    }
    
    const textResponse = await response.text();
    console.log(`[API] Parsed text response from ${endpoint}:`, textResponse);
    return textResponse;

  } catch (error) {
    console.error(`[API] Network or other fetch error for ${endpoint}:`, error);
    throw error;
  }
};