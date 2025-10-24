import { auth } from "@/auth";
import Image from "next/image";
import SignIn from "./SignIn";
import Signout from "./Signout";

export default async function Header() {
  const session = await auth();
  return (
    <>
      {session?.user ? (
        <>
          <h2>{session.user.name}</h2>
          <Image src={session.user.image} height={30} width={30} />
          <Signout/>
        </>
      ) : (
        <SignIn />
      )}
    </>
  );
}
