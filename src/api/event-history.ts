/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { apiFetch } from '../../coreApi/client';
import { EventAuditTrailData } from '../../api.types/models'

/**
 * Fetches the event history.
 * @param {string} startDate - The start date in YYYY-MM-DD format.
 * @returns {Promise<Array<object>>} A promise that resolves to the list of events.
 */
export const getEventsHistory = (startDate: string) => {
  const params = new URLSearchParams({
    skip: '0',
    limit: '5',
    isPm: 'false',
    lastFetched: 'null',
  });
  return apiFetch(`events/history?${params.toString()}`) as Promise<EventAuditTrailData[]>;
};
