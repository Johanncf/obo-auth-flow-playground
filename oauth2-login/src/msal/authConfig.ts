import type { Configuration, RedirectRequest } from "@azure/msal-browser";

// Config object to be passed to Msal on creation
export const msalConfig: Configuration = {
  auth: {
    clientId: "e498bfb3-8f6a-4180-880f-6c3ce02060fd",
    authority: "https://login.microsoftonline.com/8003bc06-826c-49e1-a14b-578377775b50",
    redirectUri: "/",
    postLogoutRedirectUri: "/",
  },
  cache: {
    cacheLocation: "sessionStorage",
  },
  system: {
    allowPlatformBroker: false, // Disables WAM Broker
  },
};

// Add here scopes for id token to be used at MS Identity Platform endpoints.
export const loginRequest: RedirectRequest = {
  scopes: ["api://214d7693-9220-489a-835b-1694fd1c3d45/DownstreamAccess"],
  // scopes: ["api://e498bfb3-8f6a-4180-880f-6c3ce02060fd/.default"],
  // scopes: ["api://e498bfb3-8f6a-4180-880f-6c3ce02060fd/Read&Write"],
  // scopes: ["User.Read"],
  prompt: "consent",
};

// Add here the endpoints for MS Graph API services you would like to use.
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me",
};
