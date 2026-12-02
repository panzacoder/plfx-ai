'use client'
// import { fetchQuery } from 'convex/nextjs'
// import { api } from '@/convex/_generated/api'
// import { getAuthToken } from './util'
// import Image from 'next/image'
import {
  SignedIn,
  SignedOut,
  SignUpButton,
  UserButton
} from '@clerk/clerk-react'

export const NavBar = () => {
  // const token = await getAuthToken()
  // const user = await fetchQuery(api.users.getMyUser, {}, { token })

  return (
    <div
      id="header"
      className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-2 py-4 text-white md:px-8  "
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-4xl font-semibold">ai.plfx.dev</span>
      </div>
      <SignedOut>
        <SignUpButton />
      </SignedOut>
      <SignedIn>
        <UserButton
          appearance={{
            elements: {
              userButtonAvatarBox: 'w-12 h-12'
            }
          }}
        />
      </SignedIn>
    </div>
  )
}
