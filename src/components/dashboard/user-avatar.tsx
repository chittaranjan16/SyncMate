import { auth } from "@/lib/auth"
import Image from "next/image"
 
export default async function UserAvatar() {
  const session = await auth()
 
  if (!session?.user) return null
 
  return (
    <div>
      <Image
        src={session.user.image || "/default-avatar.png"} // fallback
        alt="User Avatar"
        fill
        className="rounded-full object-cover"
        sizes="40px"
        priority
      />
    </div>
  )
}