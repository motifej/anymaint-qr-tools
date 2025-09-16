export type SamlEndpointMap = {
  "GET /saml/redirect-to-frontend": { method: "GET"; response: void };
  "GET /saml/login": { method: "GET"; response: void };
  "POST /saml/token/:id": { method: "POST"; params: { id: string }; body?: any; response: { token: string } | void };
  "POST /saml/login/callback": { method: "POST"; body?: any; response: void };
};
