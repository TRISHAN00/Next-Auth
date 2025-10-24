"use client"
import { doSignOut } from "@/actions";

export default function Signout() {
  return (
    <form action={doSignOut} ><button type="submit" >Sign Out</button></form>
  )
}
