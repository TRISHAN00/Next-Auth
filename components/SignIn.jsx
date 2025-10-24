"use client";

import { doSignin } from "@/actions";

export default function SignIn() {
  return (
    <form action={doSignin}>
      <button type="submit">Sign in with Google</button>
    </form>
  );
}
