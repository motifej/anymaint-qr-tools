export interface SendOtpBody { users: Array<{ company: string; username?: string; email?: string; userId?: string }>; }
export interface VerifyOtpBody { email: string; username: string; otp: string; userId?: string; company: string; }

export type AdminEmailEndpointMap = {
  "POST /api/admin-email/send-otp": { method: "POST"; body: SendOtpBody; response: void };
  "POST /api/admin-email/verify-otp": { method: "POST"; body: VerifyOtpBody; response: void };
};
