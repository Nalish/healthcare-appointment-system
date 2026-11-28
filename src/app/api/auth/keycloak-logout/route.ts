import { NextResponse } from "next/server";

async function keycloakLogout() {
  const issuer = process.env.AUTH_KEYCLOAK_ISSUER!;
  const clientId = process.env.AUTH_KEYCLOAK_ID!;

  const logoutUrl = new URL(
    `${issuer}/protocol/openid-connect/logout`
  );

  logoutUrl.searchParams.set("client_id", clientId);
  logoutUrl.searchParams.set(
    "post_logout_redirect_uri",
    "http://localhost:3000/"
  );

  return NextResponse.redirect(logoutUrl);
}

export const GET = keycloakLogout;
export const POST = keycloakLogout;