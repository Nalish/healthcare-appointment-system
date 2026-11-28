
"use server";

import { signIn } from "@/auth";

export async function loginAction() {
  await signIn("credentials", {
    email: process.env.DEMO_USER_EMAIL,
    redirectTo: "/dashboard",
  });
}

export async function signUpAction() {
  // Registration is disabled during demo mode.
  await loginAction();
}
