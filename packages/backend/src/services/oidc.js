import { Issuer, generators } from "openid-client";

let client;

export async function getOidcClient() {
  if (client) return client;

  const issuer = await Issuer.discover(process.env.OIDC_ISSUER_URL);

  client = new issuer.Client({
    client_id: process.env.OIDC_CLIENT_ID,
    client_secret: process.env.OIDC_CLIENT_SECRET,
    redirect_uris: [process.env.OIDC_REDIRECT_URI],
    response_types: ["code"],
  });

  return client;
}

export { generators };
