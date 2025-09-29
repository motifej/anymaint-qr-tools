/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as XLSX from "xlsx";

export async function excelFileToJson(file: File): Promise<any[]> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) return [];
  const worksheet = workbook.Sheets[firstSheetName];
  const json = XLSX.utils.sheet_to_json(worksheet, { defval: null });
  return Array.isArray(json) ? json : [];
}
