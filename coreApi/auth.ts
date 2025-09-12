/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { apiFetch } from './client';
import CryptoJS from 'crypto-js';

const encrypt = (data: any, encryptionPhase): any => ({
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

const getPosition = () => new Promise((res, rej) => {
      navigator.geolocation.getCurrentPosition(function (pos) {
      res(pos.coords.latitude + "," + pos.coords.longitude);
    }, () => null);
});

export const login = async ({ username, password, remember }) => {
  const ip = await fetch('https://api.ipify.org/?format=json')
    .then(res => res.json())
    .then(data => data.ip as string)
    .catch(() => null);

  const location = await getPosition();

  let payload = {
    browser: navigator.userAgent,
    ip,
    location,
    password: password,
    remember: String(remember),
    url: "/login",
    username: username,
  };

  const encryptionPhase = localStorage.getItem('_encryption_phase');

  if(encryptionPhase) {
    payload = encrypt(payload, encryptionPhase);
  }

  return apiFetch('login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};
