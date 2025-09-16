export type LambdaProxyEndpointMap = {
  "POST /api/lambda-proxy": { method: "POST"; body: { lambda_endpoint: string; data?: unknown }; response: unknown };
};
