"use server";

import { signIn } from "@/auth";

export async function loginAction() {
  await signIn("keycloak", {
    redirectTo: "/dashboard",
  });
}

export async function signUpAction() {
  await signIn("keycloak", {
    redirectTo: "/dashboard",
  });
}