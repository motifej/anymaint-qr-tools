/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { apiFetch } from './client';
import CryptoJS from 'crypto-js';

const encryptionPhase= "my-encryption-key";
const encrypt = (data: any): any => ({
  ...data,
  password: data.password
    ? CryptoJS.AES.encrypt(
        data.password,
        encryptionPhase
      ).toString()
    : undefined,
  username: data.username
    ? CryptoJS.AES.encrypt(
        data.username,
        encryptionPhase
      ).toString()
    : undefined,
});

export const login = async ({ username, password, remember }) => {
  const ip = await fetch('https://api.ipify.org/?format=json')
    .then(res => res.json())
    .then(data => data.ip as string)
    .catch(() => null);
  
  const payload = {
    browser: navigator.userAgent,
    ip,
    location: null,
    password: password,
    remember: String(remember),
    url: "/login",
    username: username,
  };

  const encryptedPayload = encrypt(payload);

  return apiFetch('login', {
    method: 'POST',
    body: JSON.stringify(encryptedPayload),
  });
};
