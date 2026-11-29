"use server";

import { redirect } from "next/navigation";

export async function loginAction() {
  redirect("/dashboard");
}

export async function signUpAction() {
  redirect("/dashboard");
}