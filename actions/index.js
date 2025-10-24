'use server'

import { signIn, signOut } from "@/auth";


export async function doSignOut() {
    await signOut();
}

export async function doSignin() {
    await signIn("google", {callbackUrl: 'http://localhost:3000/'});
}