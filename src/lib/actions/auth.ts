// src/lib/actions/auth.ts

"use server";

import { signIn, signOut } from "@/lib/auth";
import { loginSchema } from "@/lib/validations/auth";
import { ZodError } from "zod";

export const loginWithGoogle = async () => {
  await signIn("google", { redirectTo: "/dashboard" });
};

export const loginWithGithub = async () => {
  await signIn("github", { redirectTo: "/dashboard" });
};

export const loginWithCredentials = async (email: string, password: string) => {
  try {
    // Validate input on server side
    const validatedData = loginSchema.parse({ email, password });

    const res = await signIn("credentials", {
      email: validatedData.email,
      password: validatedData.password,
      redirect: false, // prevent auto-redirect
    });

    if (res?.error) {
      return { success: false, error: res.error };
    }

    return { success: true, redirectTo: "/dashboard" };
  } catch (error: unknown) {
    // Handle Zod validation errors
    if (error instanceof ZodError) {
      return { success: false, error: error.errors[0].message };
    }

    // Handle Auth.js-specific errors
    if (
      typeof error === "object" &&
      error !== null &&
      "type" in error &&
      (error as { type: string }).type === "CredentialsSignin"
    ) {
      return { success: false, error: "Invalid email or password" };
    }

    return { success: false, error: "An error occurred during login" };
  }
};

export const logout = async () => {
  await signOut({ redirectTo: "/" });
};
