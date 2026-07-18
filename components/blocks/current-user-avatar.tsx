"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface CurrentUserAvatarProps {
  name?: string | null
  imageUrl?: string | null
}

function CurrentUserAvatar({ name, imageUrl }: CurrentUserAvatarProps) {
  const initials = name
    ?.split(" ")
    ?.map((word) => word[0])
    ?.join("")
    ?.toUpperCase()

  return (
    <Avatar>
      {imageUrl && <AvatarImage src={imageUrl} alt={initials || "?"} />}
      <AvatarFallback>{initials || "?"}</AvatarFallback>
    </Avatar>
  )
}

export { CurrentUserAvatar }
