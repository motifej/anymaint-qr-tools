/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { apiFetch } from './client';

export const getTools = () => apiFetch('tools');
// export const getToolById = (id: string) => apiFetch(`tools/${id}`);
