export interface AuthTokenResponseBase {
  token: string | null;
  expiresIn: number | null;
}

export interface AuthUserInfo {
  _id?: string;
  username?: string;
  email?: string;
  roles?: string[];
}

export type AuthForbiddenStatus = "blocked" | "deactivated" | "unverified" | "deleted";

export type AuthForbiddenResponse = AuthTokenResponseBase & { user: null; status: AuthForbiddenStatus; id?: string };

export type RenewTokenResponse = {
  token: string;
  expiresIn: number;
  user: AuthUserInfo;
  isDevConnected: boolean | string;
  allowedFileExtentions?: string | string[];
  allowedImageFileExtentions?: string | string[];
  isTestConnected?: boolean | string;
  version?: string;
  signupLimit?: string | number;
  developerSMSNumber?: string | null;
  customVariables?: { [key: string]: string | number | boolean | null };
};

export type CheckFoundResponse = { found: boolean };

export type RecoveryContactResponse =
  | { passwordSent: true; username: string; password: string; name: string; company: string; waitTime: string; host: string }
  | { passwordSent: false; contacts: Array<{ name: string; email: string }> };

export type VerifyOtpResponse = { success: boolean } | { error: string };

export type AuthenticationEndpointMap = {
  "GET /api/recovery_contact/:company/:email": { method: "GET"; params: { company: string; email: string }; response: RecoveryContactResponse };
  "POST /api/register": { method: "POST"; body: { username: string; email: string; password: string }; response: { error?: string } | void };
  "POST /api/login": { method: "POST"; body: { username?: string; email?: string; password: string; remember?: string; captcha?: string }; response: AuthForbiddenResponse | RenewTokenResponse };
  "POST /api/otp-login": { method: "POST"; body: { username?: string; email?: string; password?: string; otp?: string }; response: AuthForbiddenResponse | (AuthTokenResponseBase & { user: AuthUserInfo | null; developerSMSNumber?: string | null; customVariables?: { [key: string]: string | number | boolean | null } }) };
  "GET /api/ad": { method: "GET"; query?: { name?: string }; response: { clientId: string; authority: string; policy: string; tenant: string } | AuthForbiddenResponse | void };
  "GET /api/saml": { method: "GET"; response: void };
  "POST /api/logout": { method: "POST"; response: void };
  "POST /api/verify": { method: "POST"; body: { token: string }; response: { success: boolean } };
  "POST /api/check-eligible-for-login-otp": { method: "POST"; body: { username: string }; response: { success: boolean } };
  "GET /api/renew_token": { method: "GET"; response: AuthForbiddenResponse | RenewTokenResponse };
  "GET /api/check_company/:company": { method: "GET"; params: { company: string }; response: CheckFoundResponse };
  "GET /api/check_username/:username": { method: "GET"; params: { username: string }; response: CheckFoundResponse };
  "POST /api/send-verification": { method: "POST"; body?: { id?: string }; response: { success: boolean } };
  "POST /api/send-verification/:id": { method: "POST"; params: { id: string }; body?: { email?: string }; response: { success: boolean } };
  "POST /api/callback-whatsapp": { method: "POST"; body: { event: string; data: unknown }; response: { success?: boolean } | void };
  "GET /api/callback-whatsapp-close-pm/:id": { method: "GET"; params: { id: string }; response: void | string };
  "POST /api/verify-otp": { method: "POST"; body: { otp: string }; response: VerifyOtpResponse };
  "POST /api/resend-otp": { method: "POST"; body: { username: string; email?: string }; response: { success: boolean } };
  "POST /api/add-transaction": { method: "POST"; body: { username: string; success: boolean; error?: string }; response: { success: boolean } };
  "POST /api/add-click": { method: "POST"; body: { key: string }; response: { success: boolean } };
  "POST /api/sync-task-procedure": { method: "POST"; body: { maintenanceId?: string } | { success: boolean }; response: { success: boolean } };
  "POST /api/sync-company-auto-sign-out": { method: "POST"; body?: { companyId?: string }; response: { success: boolean } };
  "POST /api/sync-deleted-tools-event": { method: "POST"; body?: { companyId?: string }; response: { success: boolean } };
  "POST /api/sync-machine-status-translation-keys": { method: "POST"; body?: { companyId?: string }; response: { success: boolean } };
  "POST /api/sync-measurement-results": { method: "POST"; body?: { companyId?: string }; response: { success: boolean } };
  "GET /api/sync-measurement-results-lcl-ucl": { method: "GET"; response: { success: boolean } };
  "GET /api/sync-tool-parts": { method: "GET"; response: { success: boolean } };
  "GET /api/sync-company-ai-maintenance-assistant": { method: "GET"; response: { success: boolean } };
};
